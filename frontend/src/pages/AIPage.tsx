import { useState } from "react";
import { useApplications } from "../contexts/ApplicationContext";

export default function AIPage() {
  const { applications, analyzeApplication } = useApplications();
  const [selectedId, setSelectedId] = useState<string>("");
  const [analysis, setAnalysis] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleAnalyze = async () => {
    if (!selectedId) return;
    setLoading(true);
    setError("");
    setAnalysis(null);
    try {
      const result = await analyzeApplication(selectedId);
      setAnalysis(result);
    } catch (err: any) {
      setError(err.message || "Analysis failed");
    }
    setLoading(false);
  };

  return (
    <div style={s.page}>
      <h1 style={s.title}>AI Analyzer</h1>
      <p style={s.subtitle}>Get feedback on your application.</p>

      <div style={s.card}>
        <select
          value={selectedId}
          onChange={(e) => setSelectedId(e.target.value)}
          style={s.select}
        >
          <option value="">Select application...</option>
          {applications?.map((app: any) => (
            <option key={app.id} value={app.id}>{app.company} — {app.title}</option>
          ))}
        </select>

        {error && <div style={s.error}>{error}</div>}

        <button
          onClick={handleAnalyze}
          disabled={!selectedId || loading}
          style={s.btn}
        >
          {loading ? "Analyzing..." : "Analyze"}
        </button>
      </div>

      {analysis && (
        <div style={s.results}>
          <div style={s.resultRow}>
            <span style={s.resultLabel}>Score</span>
            <span style={s.resultValue}>{analysis.score}/100</span>
          </div>
          <div style={s.resultRow}>
            <span style={s.resultLabel}>Match</span>
            <span style={s.resultValue}>{analysis.matchPercentage}%</span>
          </div>
          {analysis.suggestions?.length > 0 && (
            <div style={s.resultSection}>
              <span style={s.resultLabel}>Suggestions</span>
              <ul style={s.ul}>
                {analysis.suggestions.map((item: string, i: number) => (
                  <li key={i} style={s.li}>{item}</li>
                ))}
              </ul>
            </div>
          )}
          {analysis.strengths?.length > 0 && (
            <div style={s.resultSection}>
              <span style={s.resultLabel}>Strengths</span>
              <ul style={s.ul}>
                {analysis.strengths.map((item: string, i: number) => (
                  <li key={i} style={s.li}>{item}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

const s: Record<string, React.CSSProperties> = {
  page: { padding: "24px", maxWidth: "480px", margin: "0 auto" },
  title: { fontSize: "1.25rem", fontWeight: 600, marginBottom: "4px" },
  subtitle: { fontSize: "0.875rem", color: "#666", marginBottom: "24px" },
  card: {
    background: "#fafafa", border: "1px solid #e5e5e5",
    borderRadius: "8px", padding: "16px", marginBottom: "24px",
    display: "flex", flexDirection: "column", gap: "12px",
  },
  select: {
    padding: "8px 12px", background: "#fff", border: "1px solid #e5e5e5",
    borderRadius: "6px", fontSize: "0.8125rem", outline: "none",
  },
  btn: {
    background: "#111", color: "#fff", border: "none", padding: "10px",
    borderRadius: "6px", fontSize: "0.8125rem", fontWeight: 500, cursor: "pointer",
  },
  error: {
    background: "#fef2f2", color: "#dc2626", padding: "10px 12px",
    borderRadius: "6px", fontSize: "0.8125rem",
  },
  results: {
    background: "#fafafa", border: "1px solid #e5e5e5",
    borderRadius: "8px", padding: "16px",
  },
  resultRow: {
    display: "flex", justifyContent: "space-between", alignItems: "center",
    padding: "8px 0", borderBottom: "1px solid #f0f0f0",
  },
  resultLabel: { fontSize: "0.8125rem", color: "#666" },
  resultValue: { fontSize: "0.875rem", fontWeight: 600 },
  resultSection: { marginTop: "12px" },
  ul: { margin: "4px 0 0 16px", padding: 0 },
  li: { fontSize: "0.8125rem", color: "#666", marginBottom: "4px" },
};