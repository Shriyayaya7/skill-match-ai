// Groq SDK used to communicate with Groq-hosted LLMs
// (Large Language Models)
import Groq from "groq-sdk";

// Loads environment variables from .env file
import dotenv from "dotenv";

// Initialize environment variables
dotenv.config();

// Create Groq client instance
// API key is loaded securely from .env
const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

// =========================================
// AI Resume Analysis Service
// =========================================
//
// Purpose:
// - Compare resume against Job Description
// - Calculate match percentage
// - Identify strengths
// - Detect missing skills
// - Generate interview questions
// - Create learning roadmap
// - Generate hiring manager feedback
//
export const analyzeResume = async (
  resumeText,
  jobDescription
) => {

  // =========================================
  // Prompt Engineering Section
  // =========================================
  //
  // This prompt instructs the LLM to behave
  // like a Senior Technical Recruiter and
  // return a structured JSON response.
  //
  const prompt = `
You are a senior technical recruiter and hiring manager.

Analyze the candidate's resume against the job description.

Provide:
- Match Percentage (0-100)
- Key Strengths
- Missing Skills
- Interview Questions
- Learning Roadmap
- Hiring Manager Feedback

IMPORTANT:

Return ONLY valid JSON.

Do NOT return:
- markdown
- code blocks
- explanations
- notes
- comments
- text before JSON
- text after JSON

The response MUST start with {
and MUST end with }

Resume:
${resumeText}

Job Description:
${jobDescription}

JSON Format:

{
  "matchPercentage": 0,
  "strengths": [],
  "missingSkills": [],
  "interviewQuestions": [],
  "roadmap": [],
  "feedback": ""
}
`;

  // =========================================
  // LLM API CALL
  // =========================================
  //
  // Sends the prompt to Groq AI model
  // and waits for generated response.
  //
  const completion =
    await groq.chat.completions.create({

      // LLM model being used
      // Large, high-quality model suitable
      // for reasoning and structured outputs
      model: "llama-3.3-70b-versatile",

      // Chat conversation messages
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],

      // Lower temperature = more deterministic
      // and consistent JSON responses
      temperature: 0.2,
    });

  // Return only AI generated content
  // Controller layer will validate and parse it
  return completion.choices[0].message.content;
};