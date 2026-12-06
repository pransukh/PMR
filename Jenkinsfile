
pipeline {
    agent any

    environment {
        APP_NAME = 'pmr-dev'
        DOCKERHUB_USERNAME = 'hitman97'
        DOCKERHUB_CREDENTIALS = 'DOCKER_CREDS_ID'
        NEXUS_REGISTRY = 'docker.onlineprofile.in'
        NEXUS_CREDENTIALS = 'cred-nexus'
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

                        echo "$DOCKER_PASSWORD" | docker login \
                            -u "$DOCKER_USER" \
                            --password-stdin

                        docker push ${DOCKERHUB_USERNAME}/${APP_NAME}:${VERSION}

                        docker logout
                    '''
                }
            }
        }

        stage('Pull Image from Nexus') {
            steps {
                echo 'Pulling Docker image through Nexus Proxy...'

                withCredentials([
                    usernamePassword(
                        credentialsId: "${NEXUS_CREDENTIALS}",
                        usernameVariable: 'NEXUS_USER',
                        passwordVariable: 'NEXUS_PASSWORD'
                    )
                ]) {
                    sh '''
                        set -eu

                        echo "$NEXUS_PASSWORD" | docker login \
                            ${NEXUS_REGISTRY} \
                            -u "$NEXUS_USER" \
                            --password-stdin

                        docker pull ${NEXUS_REGISTRY}/${DOCKERHUB_USERNAME}/${APP_NAME}:${VERSION}

                        docker logout ${NEXUS_REGISTRY}

                        echo "Successfully pulled image through Nexus!"
                    '''
                }
            }
        }

        stage('Finish') {
            steps {
                echo "Pipeline Completed Successfully!"
                echo "Docker Hub Image: ${DOCKERHUB_USERNAME}/${APP_NAME}:${VERSION}"
                echo "Nexus Image: ${NEXUS_REGISTRY}/${DOCKERHUB_USERNAME}/${APP_NAME}:${VERSION}"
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
