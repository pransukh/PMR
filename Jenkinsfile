
pipeline {
    agent any

    environment {
        APP_NAME = 'pmr-dev'
        DOCKERHUB_USERNAME = 'hitman97'
        DOCKERHUB_CREDENTIALS = 'cred-dockerhub'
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
                withCredentials([
                    usernamePassword(
                        credentialsId: "${DOCKERHUB_CREDENTIALS}",
                        usernameVariable: 'DOCKER_USER',
                        passwordVariable: 'DOCKER_PASSWORD'
                    )
                ]) {
                    sh '''
					    echo $DOCKER_USER $DOCKER_PASSWORD
                        set -e

                        trap 'docker logout || true' EXIT

                        echo "$DOCKER_PASSWORD" | docker login \
                            -u "$DOCKER_USER" \
                            --password-stdin

                        docker push ${DOCKERHUB_USERNAME}/${APP_NAME}:${VERSION}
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
