pipeline {
    agent any

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Build Docker Image') {
            steps {
                bat 'docker build -t deepakthakur10/etp:%BUILD_NUMBER% .'
            }
        }

        stage('Push Docker Image') {
            steps {
                withCredentials([usernamePassword(
                    credentialsId: 'dockerhub-creds',
                    usernameVariable: 'DOCKER_USER',
                    passwordVariable: 'DOCKER_PASS'
                )]) {

                    bat '''
                    docker login -u %DOCKER_USER% -p %DOCKER_PASS%
                    docker push deepakthakur10/etp:%BUILD_NUMBER%
                    '''
                }
            }
        }

        stage('Deploy to Docker Swarm') {
            steps {
                bat '''
                docker service update --image deepakthakur10/etp:%BUILD_NUMBER% --force etp
                '''
            }
        }
    }

    post {
        success {
            echo 'ETP Deployment Successful'
        }

        failure {
            echo 'ETP Deployment Failed'
        }
    }
}