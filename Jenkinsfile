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
                sh 'docker build -t deepakthakur10/etp:${BUILD_NUMBER} .'
            }
        }

        stage('Push Docker Image') {
            steps {
                withCredentials([usernamePassword(
                    credentialsId: 'dockerhub-creds',
                    usernameVariable: 'DOCKER_USER',
                    passwordVariable: 'DOCKER_PASS'
                )]) {

                    sh '''
                    echo $DOCKER_PASS | docker login -u $DOCKER_USER --password-stdin
                    docker push deepakthakur10/etp:${BUILD_NUMBER}
                    '''
                }
            }
        }

        stage('Deploy to Docker Swarm') {
            steps {
                sh '''
                docker service update \
                --image deepakthakur10/etp:${BUILD_NUMBER} \
                --force etp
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