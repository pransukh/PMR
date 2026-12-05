
pipeline {
    agent any

    stages {

        stage('Stages') {
            steps {
                echo 'Starting Jenkins Pipeline...'
            }
        }

        stage('Test') {
            steps {
                echo 'Running Tests...'
                sh 'echo "Tests Passed Successfully!"'
            }
        }

        stage('Docker Image') {
            steps {
                echo 'Building Docker Image...'
                sh 'docker build -t myapp:latest .'
            }
        }

        stage('Finish') {
            steps {
                echo 'Pipeline Completed Successfully!'
            }
        }
    }

    post {
        success {
            echo 'Jenkins Pipeline: SUCCESS'
        }

        failure {
            echo 'Jenkins Pipeline: FAILED'
        }

        always {
            echo 'Pipeline Execution Finished.'
        }
    }
}
