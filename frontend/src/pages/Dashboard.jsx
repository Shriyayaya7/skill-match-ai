// React Hook for state management
import { useState } from "react";

// Axios is used to make API requests to the backend
import axios from "axios";

function Dashboard() {

  // Stores uploaded resume file
  const [resume, setResume] = useState(null);

  // Stores Job Description text
  const [jd, setJd] = useState("");

  // Stores AI analysis response
  const [result, setResult] = useState(null);

  // Controls loading state while API is processing
  const [loading, setLoading] = useState(false);

  // Reusable card styling used for all result sections
  const cardStyle = {
    background: "#f8fafc",
    padding: "20px",
    borderRadius: "12px",
    marginBottom: "20px",
    border: "1px solid #e2e8f0",
  };

  // Handles resume analysis request
  const analyzeResume = async () => {

    // Validation: Resume must be uploaded
    if (!resume) {
      alert("Please upload a resume");
      return;
    }

    // Validation: Job Description must be provided
    if (!jd.trim()) {
      alert("Please enter a Job Description");
      return;
    }

    try {

      // Show loading state
      setLoading(true);

      // Create multipart/form-data payload
      const formData = new FormData();

      // Attach resume file
      formData.append("resume", resume);

      // Attach job description
      formData.append("jd", jd);

      // Call backend API
      const response = await axios.post(
        "http://localhost:8000/api/interview/evaluate",
        formData
      );

      // Debugging logs
      console.log("FRONTEND RESPONSE:");
      console.log(response.data);

      // Save AI response in state
      setResult(response.data);

    } catch (error) {

      console.error(error);

      // Display backend error message if available
      alert(
        error?.response?.data?.message ||
          "Analysis failed"
      );

    } finally {

      // Stop loading spinner
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f5f7fb",
        padding: "20px",
      }}
    >
      {/* Main Container */}
      <div
        style={{
          maxWidth: "900px",
          margin: "auto",
          background: "white",
          padding: "30px",
          borderRadius: "16px",
          boxShadow:
            "0px 4px 20px rgba(0,0,0,0.08)",
        }}
      >

        {/* Application Title */}
        <h1
          style={{
            textAlign: "center",
            marginBottom: "10px",
          }}
        >
          🤖 Skill Match AI
        </h1>

        {/* Application Description */}
        <p
          style={{
            textAlign: "center",
            color: "#666",
            marginBottom: "30px",
          }}
        >
          Upload your resume and compare it
          against a target role
        </p>

        {/* Resume Upload Section */}
        <label>
          <strong>Resume (PDF)</strong>
        </label>

        <input
          type="file"
          accept=".pdf"
          onChange={(e) =>
            setResume(e.target.files[0])
          }
          style={{
            width: "100%",
            marginTop: "10px",
            marginBottom: "10px",
          }}
        />

        {/* Display selected file name */}
        {resume && (
          <p
            style={{
              color: "#2563eb",
              fontSize: "14px",
              marginBottom: "20px",
            }}
          >
            📄 Selected File: {resume.name}
          </p>
        )}

        {/* Job Description Input */}
        <label>
          <strong>Job Description</strong>
        </label>

        <textarea
          rows="10"
          value={jd}
          onChange={(e) => setJd(e.target.value)}
          placeholder="Paste Job Description Here..."
          style={{
            width: "100%",
            marginTop: "10px",
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #d1d5db",
            resize: "vertical",
          }}
        />

        {/* Analyze Button */}
        <button
          onClick={analyzeResume}
          disabled={loading}
          style={{
            width: "100%",
            padding: "14px",
            marginTop: "20px",
            background: loading
              ? "#94a3b8"
              : "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: loading
              ? "not-allowed"
              : "pointer",
            fontSize: "16px",
            fontWeight: "600",
          }}
        >
          {loading
            ? "🔍 AI Analyzing Resume..."
            : "Analyze Resume"}
        </button>

        {/* Render Results Only After Successful Analysis */}
        {result && (
          <div style={{ marginTop: "30px" }}>

            {/* Match Score */}
            <h2>
              🎯 Match Score:{" "}
              {result.matchPercentage}%
            </h2>

            {/* Visual Progress Bar */}
            <div
              style={{
                width: "100%",
                height: "20px",
                background: "#e5e7eb",
                borderRadius: "10px",
                overflow: "hidden",
                marginBottom: "25px",
              }}
            >
              <div
                style={{
                  width: `${result.matchPercentage}%`,
                  height: "100%",
                  background: "#22c55e",
                  transition: "0.5s",
                }}
              />
            </div>

            {/* AI Hiring Manager Feedback */}
            {result.feedback && (
              <div
                style={{
                  background: "#eff6ff",
                  padding: "20px",
                  borderRadius: "12px",
                  marginBottom: "25px",
                  border:
                    "1px solid #bfdbfe",
                }}
              >
                <h3>
                  🤖 AI Hiring Manager
                  Feedback
                </h3>

                <p>{result.feedback}</p>
              </div>
            )}

            {/* Candidate Strengths */}
            <div style={cardStyle}>
              <h3>✅ Strengths</h3>

              <ul>
                {result.strengths?.map(
                  (item, index) => (
                    <li key={index}>
                      {item}
                    </li>
                  )
                )}
              </ul>
            </div>

            {/* Missing Skills */}
            <div style={cardStyle}>
              <h3>⚠️ Missing Skills</h3>

              <ul>
                {result.missingSkills?.map(
                  (item, index) => (
                    <li key={index}>
                      {item}
                    </li>
                  )
                )}
              </ul>
            </div>

            {/* AI Generated Interview Questions */}
            <div style={cardStyle}>
              <h3>
                🎯 Interview Questions
              </h3>

              <ul>
                {result.interviewQuestions?.map(
                  (item, index) => (
                    <li key={index}>
                      {item}
                    </li>
                  )
                )}
              </ul>
            </div>

            {/* Personalized Learning Roadmap */}
            <div style={cardStyle}>
              <h3>
                🚀 Learning Roadmap
              </h3>

              <ul>
                {result.roadmap?.map(
                  (item, index) => (
                    <li key={index}>
                      {item}
                    </li>
                  )
                )}
              </ul>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;