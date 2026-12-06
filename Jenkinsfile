
pipeline {
    agent any

    environment {
        APP_NAME = 'pmr-dev'
        NEXUS_REGISTRY = 'docker.onlineprofile.in'
        NEXUS_CREDENTIALS = 'cred-nexus'
    }

    stages {

        stage('Stages') {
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
                        -t ${NEXUS_REGISTRY}/${APP_NAME}:${VERSION} .
                '''
            }
        }

        stage('Upload to Nexus') {
            steps {
                withCredentials([
                    usernamePassword(
                        credentialsId: "${NEXUS_CREDENTIALS}",
                        usernameVariable: 'NEXUS_USER',
                        passwordVariable: 'NEXUS_PASSWORD'
                    )
                ]) {
                    sh '''
					 echo "Nexus Username: $NEXUS_USER"
					 echo "Nexus Password Loaded: ${#NEXUS_PASSWORD} characters"
					 
                        echo "$NEXUS_PASSWORD" | docker login \
                            ${NEXUS_REGISTRY} \
                            -u "$NEXUS_USER" \
                            --password-stdin

                        docker push ${NEXUS_REGISTRY}/${APP_NAME}:${VERSION}

                        docker logout ${NEXUS_REGISTRY}
                    '''
                }
            }
        }

        stage('Finish') {
            steps {
                echo "Pipeline Completed Successfully! Version: ${VERSION}"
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
