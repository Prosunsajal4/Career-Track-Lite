import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function LandingPage() {
  const { user } = useAuth();

  return (
    <div style={styles.container}>
      <div style={styles.hero}>
        <h1 style={styles.title}>CareerTrack Lite</h1>
        <p style={styles.subtitle}>
          Track your job applications in one place. Stay organized, never miss a follow-up.
        </p>
        <div style={styles.actions}>
          {user ? (
            <Link to="/dashboard" style={styles.primaryBtn}>Go to Dashboard</Link>
          ) : (
            <>
              <Link to="/register" style={styles.primaryBtn}>Get Started</Link>
              <Link to="/login" style={styles.secondaryBtn}>Login</Link>
            </>
          )}
        </div>
      </div>
      <div style={styles.features}>
        <div style={styles.feature}>
          <h3>📋 Track Applications</h3>
          <p>Add all your job applications with status, source and notes.</p>
        </div>
        <div style={styles.feature}>
          <h3>📊 Dashboard</h3>
          <p>See your progress at a glance with stats and recent activity.</p>
        </div>
        <div style={styles.feature}>
          <h3>🔍 Search & Filter</h3>
          <p>Quickly find any application by company, title or status.</p>
        </div>
      </div>
      <footer style={styles.footer}>
        Built by Tanvir Hasan | ID: 2024-1-60-123
      </footer>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    minHeight: "calc(100vh - 52px)",
    display: "flex",
    flexDirection: "column",
  },
  hero: {
    textAlign: "center",
    padding: "80px 20px 60px",
    background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)",
    color: "#fff",
  },
  title: {
    fontSize: "2.5rem",
    marginBottom: "12px",
  },
  subtitle: {
    fontSize: "1.15rem",
    color: "#aaa",
    maxWidth: "500px",
    margin: "0 auto 30px",
    lineHeight: 1.6,
  },
  actions: {
    display: "flex",
    gap: "12px",
    justifyContent: "center",
  },
  primaryBtn: {
    background: "#3498db",
    color: "#fff",
    border: "none",
    padding: "12px 28px",
    borderRadius: "6px",
    fontSize: "1rem",
    fontWeight: 600,
    textDecoration: "none",
    cursor: "pointer",
  },
  secondaryBtn: {
    background: "transparent",
    color: "#fff",
    border: "1px solid #555",
    padding: "12px 28px",
    borderRadius: "6px",
    fontSize: "1rem",
    textDecoration: "none",
    cursor: "pointer",
  },
  features: {
    display: "flex",
    gap: "24px",
    padding: "60px 24px",
    justifyContent: "center",
    flexWrap: "wrap",
  },
  feature: {
    background: "#f8f9fa",
    borderRadius: "8px",
    padding: "24px",
    maxWidth: "280px",
    flex: "1",
    minWidth: "220px",
  },
  footer: {
    textAlign: "center",
    padding: "20px",
    color: "#999",
    fontSize: "0.85rem",
    marginTop: "auto",
  },
};
