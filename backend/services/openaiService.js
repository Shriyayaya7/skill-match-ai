import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export const analyzeResume = async (
  resumeText,
  jobDescription
) => {
  const prompt = `
You are an expert AI recruiter.

Analyze this resume against the job description.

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