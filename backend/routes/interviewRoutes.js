// Express framework used for creating API routes
import express from "express";

// Multer middleware used for handling file uploads
// In this project it is responsible for uploading resume PDFs
import multer from "multer";

// Controller function that contains the business logic
// for resume evaluation and AI analysis
import {
  evaluateCandidate,
} from "../controllers/interviewController.js";

// Create a new Express Router instance
// This helps organize application routes separately
const router = express.Router();

// Configure Multer storage
// Uploaded files will be temporarily stored
// inside the "uploads" folder
const upload = multer({
  dest: "uploads/",
});

// ====================================
// Resume Evaluation API
// ====================================
//
// POST /api/interview/evaluate
//
// Workflow:
// 1. Accept resume PDF upload
// 2. Store file temporarily in uploads/
// 3. Pass request to controller
// 4. Extract PDF content
// 5. Analyze resume using AI
// 6. Return structured response
//
router.post(
  "/evaluate",

  // Middleware for uploading a single file
  // Frontend must send file using field name "resume"
  upload.single("resume"),

  // Controller responsible for processing request
  evaluateCandidate
);

// Export router so it can be registered
// in server.js
export default router;