Skill Match AI
Overview

Skill Match AI is an AI-powered resume evaluation platform that compares a candidate's resume against a target job description and provides intelligent hiring insights.

Features
Resume PDF Upload
Job Description Analysis
Match Percentage Calculation
Strength Identification
Missing Skill Detection
AI Generated Interview Questions
Personalized Learning Roadmap
Hiring Manager Feedback
Tech Stack

Frontend:

React
Axios
Vite

Backend:

Node.js
Express.js
Multer
PDF Parsing

AI:

Groq API
Llama 3.3 70B
Architecture

Frontend → Express API → PDF Extraction → Groq LLM → Structured JSON → UI

Run Locally

Frontend:

cd frontend
npm install
npm run dev

Backend:

cd backend
npm install
npm run dev

Environment Variables:

GROQ_API_KEY=your_key
PORT=8000