// Jenkins pipeline with the same checks as .github/workflows/ci.yml.
// Needs a Linux agent with Docker and Docker Compose, and the Pipeline, Git, Docker Pipeline and HTML Publisher plugins.
// Not covered here: AI Guard. Its approval label lives on GitHub pull requests.

// The test run and the evidence export must use the same run ID.
void startRun() {
  env.PQF_RUN_ID = sh(returnStdout: true, script: 'echo "$(date -u +%Y%m%dT%H%M%SZ)-$(openssl rand -hex 3)"').trim()
}

// Keeps the reports of the last run. The Allure trend compares the runs with the same trend name.
void keepRun(String reportPrefix, String trend) {
  if (params.REPORTS) {
    // A report problem marks the build unstable, but never stops the sanitized export.
    catchError(buildResult: 'UNSTABLE', stageResult: 'UNSTABLE') {
      def run = "evidence/runs/${env.PQF_RUN_ID}"
      // The trend is kept in the agent's temp folder, which outlives the workspace.
      sh "SUITE=${trend} HOME=\"\$WORKSPACE_TMP\" npm run report:jenkins -- ${run} \"\$WORKSPACE_TMP/allure-trend/${trend}\""
      // Both reports share one origin and the "theme" key. Allure saves "auto", which leaves the Playwright report unreadable.
      sh '''sed -i 's|<head>|<head><script>if (!["system", "light-mode", "dark-mode"].includes(localStorage.getItem("theme"))) localStorage.removeItem("theme")</script>|' "evidence/runs/$PQF_RUN_ID/html/index.html"'''
      publishHTML(target: [reportName: "${reportPrefix}Playwright Report", reportDir: "${run}/html", reportFiles: 'index.html', keepAll: true, alwaysLinkToLastBuild: true, allowMissing: false])
      publishHTML(target: [reportName: "${reportPrefix}Allure Report", reportDir: "${run}/allure", reportFiles: 'index.html', keepAll: true, alwaysLinkToLastBuild: true, allowMissing: false])
    }
  }
  // Without REPORTS, only this sanitized export is kept.
  sh 'npm run evidence:export -- "$PQF_RUN_ID"'
  archiveArtifacts artifacts: "evidence-export/${env.PQF_RUN_ID}/**"
}

pipeline {
  agent { label 'linux && docker' }

  parameters {
    choice(name: 'SUITE', choices: ['smoke', 'regression'], description: 'QA Practice tests to run after the framework checks')
    booleanParam(name: 'REPORTS', defaultValue: true, description: 'Keep the Playwright and Allure reports. They hold raw traces, screenshots and videos: only for a private Jenkins.')
  }

  options {
    timeout(time: 60, unit: 'MINUTES')
    disableConcurrentBuilds()
    buildDiscarder(logRotator(numToKeepStr: '20', artifactNumToKeepStr: '10'))
  }

  environment {
    CI = 'true'
    // QA Practice is a live site: production means the read-only guard.
    TEST_ENV = 'production'
  }

  stages {
    stage('Start the API and the database') {
      steps {
        // Outside the workspace: the privacy gate checks every file in it.
        dir("${env.WORKSPACE_TMP}/qapractice-api") {
          git url: 'https://github.com/hakdogan1/qapractice-api.git', branch: 'main', changelog: false, poll: false
          sh 'docker compose up -d --build --wait'
        }
      }
    }

    stage('Checks and tests') {
      agent {
        dockerfile {
          dir 'ci'
          reuseNode true
          // host: the tests find the API and the database on this computer
          args '--network=host --ipc=host'
        }
      }
      stages {
        stage('Install') {
          steps {
            // Jenkins runs the container as its own user, which has no home folder there.
            sh 'HOME="$WORKSPACE_TMP" npm ci'
          }
        }

        stage('Static checks') {
          parallel {
            stage('Types') { steps { sh 'npm run typecheck' } }
            stage('Lint') { steps { sh 'npm run lint' } }
            stage('Test cases') { steps { sh 'npm run tc:validate' } }
            stage('Privacy gate') { steps { sh 'npm run privacy:check' } }
          }
        }

        stage('Framework tests') {
          steps {
            sh 'HOME="$WORKSPACE_TMP" npm run test:framework'
          }
        }

        stage('API and database') {
          steps {
            script { startRun() }
            // The public practice passwords of the local database are in .env.example.
            sh '''export $(grep -E '^(READER|WRITER)_URL=' .env.example)
              HOME="$WORKSPACE_TMP" npm run test:api-db'''
          }
          post {
            always { script { keepRun('API and DB ', 'api-db') } }
          }
        }

        stage('QA Practice') {
          steps {
            script {
              startRun()
              def script = params.SUITE == 'regression' ? 'test:qa-practice' : 'test:smoke'
              sh "HOME=\"\$WORKSPACE_TMP\" npm run ${script}"
            }
          }
          post {
            always { script { keepRun('', params.SUITE) } }
          }
        }
      }
    }
  }

  post {
    // The next build starts with new demo data. The agent keeps its workspace between builds, so the raw evidence is removed here.
    cleanup {
      sh 'docker compose -f "$WORKSPACE_TMP/qapractice-api/docker-compose.yml" down --volumes || true'
      deleteDir()
    }
  }
}
