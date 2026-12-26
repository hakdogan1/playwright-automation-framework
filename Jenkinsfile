// Jenkins pipeline with the same checks as .github/workflows/ci.yml.
// Needs a Linux agent with Docker, and the Pipeline, Git, Docker Pipeline and HTML Publisher plugins.
// Not covered here: AI Guard. Its approval label lives on GitHub pull requests.

pipeline {
  agent {
    dockerfile {
      dir 'ci'
      args '--ipc=host'
    }
  }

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

    stage('QA Practice') {
      steps {
        script {
          // The test run and the evidence export must use the same run ID.
          env.PQF_RUN_ID = sh(returnStdout: true, script: 'echo "$(date -u +%Y%m%dT%H%M%SZ)-$(openssl rand -hex 3)"').trim()
          def script = params.SUITE == 'regression' ? 'test:qa-practice' : 'test:smoke'
          sh "HOME=\"\$WORKSPACE_TMP\" npm run ${script}"
        }
      }
      post {
        always {
          script {
            if (params.REPORTS) {
              // A report problem marks the build unstable, but never stops the sanitized export.
              catchError(buildResult: 'UNSTABLE', stageResult: 'UNSTABLE') {
                def run = "evidence/runs/${env.PQF_RUN_ID}"
                // The allure2 view can turn off Google Analytics; the default (awesome) view cannot.
                sh "HOME=\"\$WORKSPACE_TMP\" ALLURE_NO_ANALYTICS=true npx --no-install allure allure2 ${run}/allure-results --output ${run}/allure --name 'QA Practice'"
                // Both reports share one origin and the "theme" key. Allure saves "auto", which leaves the Playwright report unreadable.
                sh '''sed -i 's|<head>|<head><script>if (!["system", "light-mode", "dark-mode"].includes(localStorage.getItem("theme"))) localStorage.removeItem("theme")</script>|' "evidence/runs/$PQF_RUN_ID/html/index.html"'''
                publishHTML(target: [reportName: 'Playwright Report', reportDir: "${run}/html", reportFiles: 'index.html', keepAll: true, alwaysLinkToLastBuild: true, allowMissing: false])
                publishHTML(target: [reportName: 'Allure Report', reportDir: "${run}/allure", reportFiles: 'index.html', keepAll: true, alwaysLinkToLastBuild: true, allowMissing: false])
              }
            }
          }
          // Without REPORTS, only this sanitized export is kept.
          sh 'npm run evidence:export -- "$PQF_RUN_ID"'
          archiveArtifacts artifacts: "evidence-export/${env.PQF_RUN_ID}/**"
        }
      }
    }
  }

  post {
    // The agent keeps its workspace between builds, so the raw evidence is removed here.
    cleanup { deleteDir() }
  }
}
