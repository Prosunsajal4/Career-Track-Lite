import { useState } from "react";
import type { FormEvent } from "react";
import api from "../services/api";

export default function AIPage() {
  const [jobDescription, setJobDescription] = useState("");
  const [analysis, setAnalysis] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setAnalysis("");

    if (!jobDescription.trim()) {
      setError("Please paste a job description");
      return;
    }

    setLoading(true);
    try {
      const res = await api.post("/ai/analyze", { jobDescription });
      setAnalysis(res.data.analysis);
    } catch (err: any) {
      setError(err.response?.data?.error || "Failed to analyze");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <h1>AI Job Analyzer</h1>
      <p style={styles.subtitle}>Paste a job description to get insights, skills, and interview questions.</p>

      <form onSubmit={handleSubmit} style={styles.form}>
        <textarea
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          placeholder="Paste the full job description here..."
          style={styles.textarea}
          rows={10}
        />
        {error && <div style={styles.error}>{error}</div>}
        <button type="submit" style={styles.btn} disabled={loading}>
          {loading ? "Analyzing..." : "Analyze Job Description"}
        </button>
      </form>

      {analysis && (
        <div style={styles.result}>
          <h2>Analysis</h2>
          <pre style={styles.pre}>{analysis}</pre>
        </div>
      )}
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    maxWidth: "800px",
    margin: "0 auto",
    padding: "24px",
  },
  subtitle: {
    color: "#888",
    marginBottom: "24px",
  },
  form: {
    marginBottom: "24px",
  },
  textarea: {
    width: "100%",
    padding: "12px",
    border: "1px solid #ddd",
    borderRadius: "6px",
    fontSize: "0.95rem",
    fontFamily: "inherit",
    resize: "vertical",
    boxSizing: "border-box",
    marginBottom: "12px",
  },
  btn: {
    padding: "10px 24px",
    background: "#8e44ad",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    fontSize: "1rem",
    cursor: "pointer",
  },
  error: {
    background: "#fdedec",
    color: "#e74c3c",
    padding: "10px 12px",
    borderRadius: "4px",
    marginBottom: "12px",
    fontSize: "0.9rem",
  },
  result: {
    background: "#fff",
    borderRadius: "8px",
    padding: "24px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
  },
  pre: {
    whiteSpace: "pre-wrap",
    fontFamily: "inherit",
    fontSize: "0.95rem",
    lineHeight: 1.6,
    color: "#333",
  },
};
