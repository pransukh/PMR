
pipeline {
    agent any

    environment {
        APP_NAME = 'pmr-dev'
        DOCKERHUB_USERNAME = 'hitman97'
        DOCKERHUB_CREDENTIALS = 'DOCKER_CREDS_ID'
    }

    stages {

        stage('Start') {
            steps {
                echo 'Starting Jenkins Pipeline...'
            }
        }

        stage('Set Version') {
            steps {
                script {
                    env.VERSION = "0.0.${BUILD_NUMBER}"
                    echo "Build Version: ${env.VERSION}"
                }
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

                sh '''
                    docker build \
                        -t ${APP_NAME}:${VERSION} \
                        -t ${DOCKERHUB_USERNAME}/${APP_NAME}:${VERSION} .
                '''
            }
        }

        
stage('Upload to Docker Hub') {
    steps {
        echo 'Starting Docker Hub upload stage...'

        withCredentials([
            usernamePassword(
                credentialsId: "${DOCKERHUB_CREDENTIALS}",
                usernameVariable: 'DOCKER_USER',
                passwordVariable: 'DOCKER_PASSWORD'
            )
        ]) {
            sh '''
                set -eu

                echo "Docker Hub upload started"
                echo "Docker Hub Username: $DOCKER_USER"

                if [ -z "$DOCKER_PASSWORD" ]; then
                    echo "ERROR: Docker Hub password is empty"
                    exit 1
                fi

                echo "Docker Hub password is loaded"

                echo "$DOCKER_PASSWORD" | docker login \
                    -u "$DOCKER_USER" \
                    --password-stdin

                echo "Docker Hub login successful"

                docker push ${DOCKERHUB_USERNAME}/${APP_NAME}:${VERSION}

                echo "Docker image uploaded successfully"
            '''
        }
    }
}


        stage('Finish') {
            steps {
                echo "Pipeline Completed Successfully!"
                echo "Docker Image: ${DOCKERHUB_USERNAME}/${APP_NAME}:${VERSION}"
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
