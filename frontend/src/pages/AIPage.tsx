import { useState } from "react";
import { useApplications } from "../contexts/ApplicationContext";

export default function AIPage() {
  const { applications, analyzeApplication } = useApplications();
  const [selectedAppId, setSelectedAppId] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const selectedApp = applications?.find(a => a.id === selectedAppId);

  const handleAnalyze = async () => {
    if (!selectedAppId) return;
    setLoading(true);
    setError("");
    setAnalysis(null);
    try {
      const result = await analyzeApplication(selectedAppId);
      setAnalysis(result);
    } catch (err: any) {
      setError(err.message || "Analysis failed");
    }
    setLoading(false);
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h1 style={styles.title}>AI Job Analyzer</h1>
        <p style={styles.subtitle}>Get insights and feedback on your applications</p>

        <div style={styles.card}>
          <div style={styles.selectSection}>
            <h3 style={styles.selectTitle}>Select an Application</h3>
            <select
              value={selectedAppId || ""}
              onChange={(e) => setSelectedAppId(e.target.value || null)}
              style={styles.select}
            >
              <option value="">Choose an application...</option>
              {applications?.map((app: any) => (
                <option key={app.id} value={app.id}>
                  {app.company} - {app.title}
                </option>
              ))}
            </select>
            {selectedApp && (
              <div style={styles.appInfo}>
                <h4>{selectedApp.company} - {selectedApp.title}</h4>
                <span style={{ ...styles.statusBadge, backgroundColor: getStatusColor(selectedApp.status) }}>
                  {selectedApp.status}
                </span>
              </div>
            )}
          </div>

          {error && <div style={styles.error}>{error}</div>}

          <button
            onClick={handleAnalyze}
            disabled={!selectedAppId || loading}
            style={styles.analyzeBtn}
          >
            {loading ? "Analyzing..." : "Analyze Application"}
          </button>

          {analysis && (
            <div style={styles.results}>
              <h3 style={styles.resultsTitle}>Analysis Results</h3>
              <div style={styles.resultItem}>
                <h4>Score</h4>
                <p style={styles.score}>{analysis.score}/100</p>
              </div>
              <div style={styles.resultItem}>
                <h4>Match</h4>
                <p>{analysis.matchPercentage}% match</p>
              </div>
              {analysis.suggestions && (
                <div style={styles.resultItem}>
                  <h4>Suggestions</h4>
                  <ul style={styles.suggestions}>
                    {analysis.suggestions.map((s: string, i: number) => (
                      <li key={i}>{s}</li>
                    ))}
                  </ul>
                </div>
              )}
              {analysis.strengths && (
                <div style={styles.resultItem}>
                  <h4>Strengths</h4>
                  <ul style={styles.suggestions}>
                    {analysis.strengths.map((s: string, i: number) => (
                      <li key={i}>{s}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function getStatusColor(status: string) {
  switch (status) {
    case "saved": return "#a3a3a3";
    case "applied": return "#0ea5e9";
    case "interview": return "#22c55e";
    case "offer": return "#f59e0b";
    case "rejected": return "#ef4444";
    default: return "#a3a3a3";
  }
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0a0a0a 0%, #111111 100%)",
    padding: "24px",
    color: "#fafafa",
  },
  container: {
    maxWidth: "800px",
    margin: "0 auto",
  },
  title: {
    fontSize: "2rem",
    fontWeight: 800,
    textAlign: "center",
    marginBottom: "12px",
  },
  subtitle: {
    color: "#888",
    textAlign: "center",
    marginBottom: "48px",
  },
  card: {
    background: "rgba(255,255,255,0.02)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "16px",
    padding: "32px",
    boxShadow: "0 4px 6px -1px rgba(0,0,0,0.3)",
  },
  selectSection: {
    marginBottom: "24px",
  },
  selectTitle: {
    fontSize: "1.1rem",
    fontWeight: 600,
    marginBottom: "12px",
  },
  select: {
    width: "100%",
    padding: "12px 16px",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "12px",
    color: "#fafafa",
    fontSize: "1rem",
    outline: "none",
    cursor: "pointer",
    marginBottom: "16px",
  },
  appInfo: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    marginTop: "12px",
  },
  statusBadge: {
    fontSize: "0.8rem",
    fontWeight: 600,
    padding: "6px 12px",
    borderRadius: "9999px",
    color: "#fff",
    textTransform: "capitalize",
  },
  error: {
    background: "rgba(239, 68, 68, 0.1)",
    border: "1px solid rgba(239, 68, 68, 0.3)",
    color: "#f87171",
    padding: "12px",
    borderRadius: "12px",
    marginBottom: "24px",
  },
  analyzeBtn: {
    width: "100%",
    background: "#8b5cf6",
    color: "#fff",
    border: "none",
    padding: "14px",
    borderRadius: "12px",
    fontWeight: 600,
    fontSize: "1rem",
    cursor: "pointer",
    transition: "all 0.2s ease",
    marginBottom: "32px",
  },
  results: {
    marginTop: "24px",
    padding: "24px",
    background: "rgba(255,255,255,0.03)",
    borderRadius: "12px",
    border: "1px solid rgba(255,255,255,0.1)",
  },
  resultsTitle: {
    fontSize: "1.25rem",
    fontWeight: 600,
    marginBottom: "20px",
  },
  resultItem: {
    marginBottom: "16px",
  },
  score: {
    fontSize: "2rem",
    fontWeight: 800,
    color: "#8b5cf6",
  },
  suggestions: {
    margin: "8px 0 0 0",
    paddingLeft: "20px",
  },
};