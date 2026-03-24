pipeline {
    agent {
        docker {
            image 'node:24-alpine'
        }
    }
    stages {
        stage("Test version") {
            steps {
                sh 'node --version'
            }
        }
        stage("Install") {
            steps {
                sh 'npm install'
            }
        }
        stage("Test API") {
            steps {
                sh 'node -e "require(\"./src/service/taskService\")" '
            }
        }
    }
}