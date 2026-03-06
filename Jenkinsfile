pipeline {
    agent any

    stages {
        stage('Install Dependencies') {
            steps {
                bat 'npm install'
            }
        }

        stage('Build Docker Image') {
            steps {
                bat 'docker build -t devops-demo .'
            }
        }

        stage('Remove Old Container') {
            steps {
                bat 'docker rm -f devops-demo-container'
            }
            post {
                unsuccessful {
                    echo 'No existing container to remove'
                }
            }
        }

        stage('Run Container') {
            steps {
                bat 'docker run -d --name devops-demo-container -p 4001:4000 devops-demo'
            }
        }
    }
}