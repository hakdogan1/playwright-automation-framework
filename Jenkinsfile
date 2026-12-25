// Jenkins pipeline with the same checks as .github/workflows/ci.yml.
// Needs a Linux agent with Docker, and the Pipeline, Git and Docker Pipeline plugins.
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
          // Raw traces, screenshots and videos stay out of Jenkins. Only the sanitized export is kept.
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
