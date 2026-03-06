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

        stage('Run Container') {
            steps {
                bat 'docker rm -f devops-demo-container || exit 0'
                bat 'docker run -d --name devops-demo-container -p 4000:4000 devops-demo'
            }
        }
    }
    
}