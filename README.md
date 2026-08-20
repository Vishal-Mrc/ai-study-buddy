AI Study Buddy

A full-stack AI-powered study assistant that helps students ask questions, interact with an AI tutor, and upload PDF learning material.

🚀 Live Demo

Live Application:
https://ai-study-buddy-frontend-ykiqpo3zhq-uc.a.run.app

GitHub Repository:
https://github.com/Vishal-Mrc/ai-study-buddy

📌 Overview

AI Study Buddy is a full-stack web application designed to provide students with an interactive AI-powered study assistant.

Users can:

🔐 Login or continue as a guest
💬 Ask the AI study assistant questions
📄 Upload PDF study material
🤖 Use AI to assist with learning
🌐 Access the application through a publicly deployed web interface

The application is containerized with Docker and deployed to Google Cloud using separate frontend and backend Cloud Run services.

🏗️ Architecture
                         USER
                           │
                           ▼
                ┌─────────────────────┐
                │      Cloud Run      │
                │      Frontend       │
                │    React + Vite     │
                │       + Nginx       │
                └──────────┬──────────┘
                           │
                           │ API Requests
                           ▼
                ┌─────────────────────┐
                │      Cloud Run      │
                │       Backend       │
                │    Python/FastAPI   │
                └──────────┬──────────┘
                           │
                           ▼
                ┌─────────────────────┐
                │     AI Service      │
                │      AI API         │
                └─────────────────────┘




                 CI/CD DEPLOYMENT


              ┌─────────────────────┐
              │       GitHub        │
              └──────────┬──────────┘
                         │
                         ▼
              ┌─────────────────────┐
              │   GitHub Actions    │
              └──────────┬──────────┘
                         │
                         ▼
              ┌─────────────────────┐
              │ Workload Identity   │
              │    Federation       │
              └──────────┬──────────┘
                         │
                         ▼
              ┌─────────────────────┐
              │ Artifact Registry   │
              │                     │
              │ Frontend + Backend  │
              │ Docker Images       │
              └──────────┬──────────┘
                         │
                         ▼
              ┌─────────────────────┐
              │     Cloud Run       │
              │ Frontend + Backend  │
              └─────────────────────┘
🛠️ Technologies Used
Frontend
React
Vite
JavaScript
Axios
React Router
Nginx
Backend
Python
FastAPI
REST APIs
AI API integration
Google Cloud
Cloud Run
Artifact Registry
IAM
Workload Identity Federation
DevOps
Docker
Git
GitHub
GitHub Actions
CI/CD
☁️ Google Cloud Deployment

The application is deployed as two independent Cloud Run services.

Frontend
ai-study-buddy-frontend

The React application is compiled into a production build using Vite and served using Nginx.

Backend
ai-study-buddy-backend

The Python/FastAPI backend provides the APIs required by the frontend.

Both services run as Docker containers on Google Cloud Run.

Docker images are stored in:

Artifact Registry
us-central1
ai-study-buddy
🐳 Docker

Both application components are containerized independently.

Frontend

The frontend uses a multi-stage Docker build:

Node.js
   │
   ▼
npm ci
   │
   ▼
Vite production build
   │
   ▼
Nginx
   │
   ▼
Cloud Run

This keeps the production container smaller by using Node.js only during the build stage.

Backend

The Python/FastAPI application is packaged into its own Docker image and deployed separately to Cloud Run.

🔄 CI/CD Pipeline

The project uses GitHub Actions to automatically build and deploy the application whenever changes are pushed to the main branch.

                    git push
                       │
                       ▼
                GitHub Actions
                       │
                       ▼
            Google Cloud Authentication
                       │
                       ▼
              Build Backend Image
                       │
                       ▼
              Push to Artifact Registry
                       │
                       ▼
             Deploy Backend to Cloud Run
                       │
                       ▼
              Build Frontend Image
                       │
                       ▼
              Push to Artifact Registry
                       │
                       ▼
             Deploy Frontend to Cloud Run
Authentication

GitHub Actions authenticates to Google Cloud using Workload Identity Federation.

This allows GitHub Actions to access Google Cloud without storing a long-lived service-account private key inside the GitHub repository.

The workflow is restricted to the repository:

Vishal-Mrc/ai-study-buddy
🔐 Security

Sensitive credentials are kept outside the source code.

The project uses:

Google Cloud IAM
Workload Identity Federation
Service accounts
Environment variables
.gitignore
GitHub Actions permissions

API keys and private credentials should never be committed to the repository.

📂 Project Structure
AIStuddyBuddy-main/
│
├── Backend/
│   ├── main.py
│   ├── auth.py
│   ├── Dockerfile
│   ├── requirements.txt
│   └── .gitignore
│
├── Frontend/
│   └── smart-server/
│       ├── src/
│       ├── public/
│       ├── Dockerfile
│       ├── package.json
│       └── vite.config.js
│
├── .github/
│   └── workflows/
│       └── deploy.yml
│
└── README.md
🧪 Testing

The application was tested both locally and after deployment to Google Cloud.

Testing included:

✅ Frontend functionality
✅ Guest/login functionality
✅ AI question and answer functionality
✅ PDF upload functionality
✅ Frontend-to-backend API communication
✅ Docker builds
✅ Artifact Registry image pushes
✅ Cloud Run deployment
✅ Public Cloud Run application
✅ GitHub Actions CI/CD deployment

The final deployed application was tested through the public Cloud Run URL.

💡 What I Learned

This project helped me understand how multiple cloud and development technologies work together to create a production-style application.

Key areas included:

Building a full-stack application
Developing REST APIs
Containerizing applications with Docker
Creating production React builds
Serving applications using Nginx
Deploying containers to Cloud Run
Managing images with Artifact Registry
Configuring Google Cloud IAM
Implementing Workload Identity Federation
Building GitHub Actions CI/CD pipelines
Connecting frontend and backend services
Troubleshooting Docker and production build issues
Managing environment variables and secrets
🎯 Future Improvements

Possible future improvements include:

Automated application testing in CI/CD
Cloud Monitoring and alerting
Persistent study history
Conversation history
Improved PDF processing
Improved authentication
Terraform infrastructure deployment
Container vulnerability scanning
Custom domain configuration
👨‍💻 Author

Vishal Moothoo

GitHub:
https://github.com/Vishal-Mrc