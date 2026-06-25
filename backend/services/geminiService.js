import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

console.log("Gemini Key Loaded:", !!process.env.GEMINI_API_KEY);
console.log("Key Prefix:", process.env.GEMINI_API_KEY?.slice(0, 10));

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export const analyzeResume = async (
  resumeText,
  jobDescription
) => {
  const prompt = `
You are a senior technical recruiter.

Analyze the candidate resume against the job description.

Resume:
${resumeText}

Job Description:
${jobDescription}

Return ONLY valid JSON:

{
  "matchPercentage": 0,
  "strengths": [],
  "missingSkills": [],
  "interviewQuestions": [],
  "roadmap": []
}
`;

  const response = await ai.models.generateContent({
    model: "gemini-2.0-flash",
    contents: prompt,
  });

  return response.text;
};