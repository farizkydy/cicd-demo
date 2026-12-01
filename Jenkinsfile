// Jenkinsfile: pipeline CI/CD untuk project Vite + React (Day 35).
// Syarat Jenkins: plugin "Docker Pipeline", Docker tersedia di node Jenkins,
// dan 2 credential bertipe "Secret text": netlify-token dan netlify-site-id.
pipeline {
  // Semua perintah berjalan di dalam container Node
  agent {
    docker {
      image 'node:lts'
      // npm butuh folder HOME yang bisa ditulis di dalam container
      args '-e HOME=/tmp'
    }
  }

  // Secret diambil dari Jenkins Credentials, tidak ditulis di kode
  environment {
    NETLIFY_AUTH_TOKEN = credentials('netlify-token')
    NETLIFY_SITE_ID    = credentials('netlify-site-id')
  }

  stages {
    stage('Install') {
      steps { sh 'npm ci' }
    }
    stage('Lint') {
      steps { sh 'npm run lint' }
    }
    stage('Build') {
      steps { sh 'npm run build' }
    }
    stage('Deploy') {
      // "when branch" hanya bekerja di Multibranch Pipeline
      when { branch 'main' }
      steps { sh 'npx netlify-cli deploy --dir=dist --prod' }
    }
  }

  post {
    success { echo 'Pipeline sukses' }
    failure { echo 'Pipeline gagal, cek Console Output' }
  }
}
