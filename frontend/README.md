# TalentCopilot AI

## Overview

TalentCopilot AI is an AI-powered resume analysis platform built to evaluate how closely a candidate matches a specific job role.

The application uses Large Language Models (LLMs) to perform semantic analysis between a resume and a job description, generating actionable hiring insights.

---

## Features

### Resume Parsing

* Upload PDF resumes
* Extract text automatically

### AI Resume Analysis

* Match percentage calculation
* Strength identification
* Missing skills detection

### Interview Preparation

* AI-generated interview questions
* Personalized learning roadmap

### Hiring Manager Feedback

* Recruiter-style assessment
* Candidate suitability summary

### Error Handling

* Invalid PDF detection
* Empty job description validation
* AI response validation
* JSON parsing safeguards

---

## Tech Stack

Frontend

* React.js
* Axios
* Vite

Backend

* Node.js
* Express.js
* Multer

AI Layer

* Groq API
* Llama 3.3 70B Versatile

Document Processing

* PDF Parsing

---

## Project Flow

1. User uploads a PDF resume.
2. User enters a Job Description.
3. Resume text is extracted.
4. AI compares resume and job description.
5. Structured JSON response is generated.
6. Results are displayed on the dashboard.

---

## Output Generated

* Match Percentage
* Strengths
* Missing Skills
* Interview Questions
* Learning Roadmap
* Hiring Manager Feedback
