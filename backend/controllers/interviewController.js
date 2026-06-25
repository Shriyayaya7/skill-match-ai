// Node.js File System module
// Used to read uploaded PDF files and delete them after processing
import fs from "fs";

// Utility function that extracts readable text from PDF files
import { extractTextFromPDF } from "../utils/pdfReader.js";

// AI service responsible for resume analysis using Groq LLM
import { analyzeResume } from "../services/groqService.js";

// Main controller function
// Handles resume upload, PDF parsing, AI analysis,
// response validation, and error handling
export const evaluateCandidate = async (
  req,
  res
) => {
  try {

    // Debug Log
    // Indicates API request has reached controller
    console.log("STEP 1");

    // ==========================
    // REQUEST VALIDATION
    // ==========================

    // Validate resume file upload
    if (!req.file) {
      return res.status(400).json({
        message:
          "Please upload a PDF resume.",
      });
    }

    // Validate Job Description input
    if (!req.body.jd?.trim()) {
      return res.status(400).json({
        message:
          "Please enter a Job Description.",
      });
    }

    // ==========================
    // READ UPLOADED PDF
    // ==========================

    // Read uploaded file from temporary storage
    const fileBuffer =
      fs.readFileSync(req.file.path);

    console.log("STEP 2");

    // ==========================
    // PDF TEXT EXTRACTION
    // ==========================

    // Convert PDF content into plain text
    const resumeText =
      await extractTextFromPDF(fileBuffer);

    // Validate extracted content
    if (!resumeText) {
      return res.status(400).json({
        message:
          "Could not extract text from the PDF.",
      });
    }

    // ==========================
    // CLEAN EXTRACTED TEXT
    // ==========================

    // Remove extra spaces, line breaks,
    // and formatting noise from PDF
    const cleanedResumeText =
      resumeText.replace(/\s+/g, " ").trim();

    // Detect scanned/image-based PDFs
    // which usually produce very little text
    if (cleanedResumeText.length < 100) {
      return res.status(400).json({
        message:
          "This appears to be a scanned or unsupported PDF. Please upload a text-based PDF.",
      });
    }

    console.log("STEP 3");

    // Useful debug metric
    // Helps verify successful extraction
    console.log(
      `Extracted Resume Length: ${resumeText.length}`
    );

    // ==========================
    // AI ANALYSIS
    // ==========================

    // Send resume text and Job Description
    // to Groq AI model for evaluation
    const result =
      await analyzeResume(
        cleanedResumeText,
        req.body.jd
      );

    console.log("STEP 4");
    console.log(result);

    // ==========================
    // AI RESPONSE VALIDATION
    // ==========================

    // AI returned empty response
    if (!result) {
      return res.status(500).json({
        message:
          "AI service returned an empty response.",
      });
    }

    // Remove markdown code blocks if AI
    // accidentally wraps JSON inside them
    const cleanResult = result
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    // Ensure response starts with JSON object
    if (!cleanResult.startsWith("{")) {

      console.log(
        "INVALID AI RESPONSE:"
      );

      console.log(cleanResult);

      return res.status(422).json({
        message:
          "AI returned an unexpected format. Please try again.",
      });
    }

    try {

      // Convert AI response string into JSON object
      const parsedResult =
        JSON.parse(cleanResult);

      // Validate expected schema
      if (
        parsedResult.matchPercentage ===
        undefined
      ) {
        return res.status(422).json({
          message:
            "AI response structure is invalid.",
        });
      }

      // Send successful response back to frontend
      res.json(parsedResult);

    } catch (parseError) {

      // JSON parsing failed
      // Usually happens when AI returns malformed JSON
      console.log(
        "AI Returned Invalid JSON"
      );

      console.log(cleanResult);

      return res.status(422).json({
        message:
          "AI could not analyze this resume properly. Please try another resume.",
      });
    }

  } catch (error) {

    // ==========================
    // GLOBAL ERROR HANDLER
    // ==========================

    console.log("ERROR OCCURRED");
    console.log(error);

    let errorMessage =
      "Resume analysis failed. Please try again.";

    // AI request validation error
    if (error.status === 400) {
      errorMessage =
        "AI generated an invalid response. Please retry.";
    }

    // API Rate Limit reached
    if (error.status === 429) {
      errorMessage =
        "Rate limit reached. Please wait a moment and try again.";
    }

    // AI provider unavailable
    if (error.status === 503) {
      errorMessage =
        "AI service is temporarily unavailable.";
    }

    return res.status(500).json({
      message: errorMessage,
    });

  } finally {

    // ==========================
    // FILE CLEANUP
    // ==========================

    // Remove uploaded file after processing
    // Prevents unnecessary storage growth
    try {

      if (
        req.file &&
        fs.existsSync(req.file.path)
      ) {
        fs.unlinkSync(req.file.path);
      }

    } catch (cleanupError) {

      // Log cleanup failures
      // Does not affect API response
      console.log(
        "FILE CLEANUP ERROR:"
      );

      console.log(cleanupError);
    }
  }
};