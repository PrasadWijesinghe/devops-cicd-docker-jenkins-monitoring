pipeline {
    agent any

    environment {
        IMAGE_NAME = 'prasadwijesinghe/devops-demo'
    }

    stages {
        stage('Install Dependencies') {
            steps {
                bat 'npm install'
            }
        }

        stage('Build Docker Image') {
            steps {
                bat 'docker build -t devops-demo .'
                bat 'docker tag devops-demo %IMAGE_NAME%:latest'
            }
        }

        stage('Push to Docker Hub') {
            steps {
                withCredentials([usernamePassword(
                    credentialsId: 'dockerhub-creds',
                    usernameVariable: 'DOCKERHUB_USER',
                    passwordVariable: 'DOCKERHUB_TOKEN'
                )]) {
                    bat 'docker login -u %DOCKERHUB_USER% -p %DOCKERHUB_TOKEN%'
                    bat 'docker push %IMAGE_NAME%:latest'
                }
            }
        }

        stage('Remove Old Container') {
            steps {
                bat 'docker rm -f devops-demo-container'
            }
        }

        stage('Run Container') {
            steps {
                bat 'docker run -d --name devops-demo-container -p 4001:4000 devops-demo'
            }
        }
    }
}