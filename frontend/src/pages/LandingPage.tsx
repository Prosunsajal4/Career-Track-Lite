import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function LandingPage() {
  const { user } = useAuth();

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.content}>
          <div style={styles.textBlock}>
            <div style={styles.logo}>
              <span style={styles.logoMark}>C</span>
              <span style={styles.logoText}>CareerTrack</span>
              <span style={styles.logoSub}>Lite</span>
            </div>
            <h1 style={styles.title}>
              Track Your Job Search
              <br />
              <span style={styles.highlight}>in One Place</span>
            </h1>
            <p style={styles.subtitle}>
              Manage applications, track progress, and never miss a follow-up.
            </p>
            <div style={styles.actions}>
              {user ? (
                <Link to="/dashboard" style={styles.btnPrimary}>Go to Dashboard</Link>
              ) : (
                <>
                  <Link to="/register" style={styles.btnPrimary}>Get Started</Link>
                  <Link to="/login" style={styles.btnSecondary}>Login</Link>
                </>
              )}
            </div>
          </div>
        </div>
        <div style={styles.illustration}>
          <div style={styles.bgPattern}></div>
          <div style={styles.mockup}>
            <div style={styles.mockupHeader}></div>
            <div style={styles.mockupBody}>
              <div style={styles.mockupRow}></div>
              <div style={styles.mockupRow}></div>
              <div style={styles.mockupRow}></div>
            </div>
          </div>
        </div>
      </div>
      <div style={styles.featuresSection}>
        <h2 style={styles.featuresTitle}>Features</h2>
        <div style={styles.featuresGrid}>
          <FeatureCard icon="📋" title="Track Applications" text="Add and manage all your job applications with detailed notes and status tracking." />
          <FeatureCard icon="📊" title="Dashboard" text="See your progress at a glance with statistics and recent activity overview." />
          <FeatureCard icon="🔍" title="Search & Filter" text="Quickly find applications by company, title, status, or source." />
        </div>
      </div>
      <footer style={styles.footer}>
        <p>Made with ❤️ for job seekers</p>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, text }: { icon: string; title: string; text: string }) {
  return (
    <div style={styles.featureCard}>
      <div style={styles.featureIcon}>{icon}</div>
      <h3 style={styles.featureTitle}>{title}</h3>
      <p style={styles.featureText}>{text}</p>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0a0a0a 0%, #111111 100%)",
    color: "#fafafa",
  },
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "60px 24px",
    display: "flex",
    gap: "48px",
    alignItems: "center",
    flexWrap: "wrap",
  },
  content: {
    flex: 1,
    minWidth: "300px",
  },
  illustration: {
    flex: 1,
    minWidth: "300px",
    position: "relative",
  },
  logo: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    marginBottom: "24px",
  },
  logoMark: {
    fontSize: "2rem",
    fontWeight: "800",
  },
  logoText: {
    fontSize: "2rem",
    fontWeight: "700",
    color: "#fff",
  },
  logoSub: {
    fontSize: "1.5rem",
    color: "#8b5cf6",
    fontWeight: "400",
  },
  title: {
    fontSize: "2.5rem",
    fontWeight: "800",
    lineHeight: 1.2,
    marginBottom: "16px",
  },
  highlight: {
    color: "#8b5cf6",
  },
  subtitle: {
    fontSize: "1.1rem",
    color: "#888",
    marginBottom: "32px",
    maxWidth: "500px",
    lineHeight: 1.6,
  },
  actions: {
    display: "flex",
    gap: "12px",
    flexWrap: "wrap",
  },
  btnPrimary: {
    background: "#8b5cf6",
    color: "#fff",
    padding: "12px 28px",
    borderRadius: "12px",
    fontWeight: 600,
    textDecoration: "none",
    transition: "all 0.2s ease",
    transform: "translateY(0)",
  },
  btnSecondary: {
    background: "transparent",
    color: "#888",
    border: "1px solid #333",
    padding: "12px 28px",
    borderRadius: "12px",
    textDecoration: "none",
    transition: "all 0.2s ease",
  },
  mockup: {
    background: "rgba(255,255,255,0.02)",
    borderRadius: "16px",
    border: "1px solid rgba(255,255,255,0.1)",
    boxShadow: "0 25px 50px -12px rgba(0,0,0,0.5)",
    overflow: "hidden",
  },
  mockupHeader: {
    height: "40px",
    background: "linear-gradient(90deg, #1e40af, #3b82f6)",
  },
  mockupBody: {
    padding: "24px",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  mockupRow: {
    height: "20px",
    background: "#333",
    borderRadius: "4px",
    animation: "pulse 2s ease-in-out infinite",
  },
  featuresSection: {
    padding: "80px 24px",
    background: "linear-gradient(180deg, transparent 0%, rgba(255,255,255,0.02) 100%)",
  },
  featuresTitle: {
    textAlign: "center",
    fontSize: "2rem",
    fontWeight: 700,
    marginBottom: "48px",
  },
  featuresGrid: {
    display: "flex",
    gap: "24px",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  featureCard: {
    background: "rgba(255,255,255,0.02)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "16px",
    padding: "24px",
    maxWidth: "300px",
    textAlign: "center",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
  },
  featureIcon: {
    fontSize: "2.5rem",
    marginBottom: "16px",
  },
  featureTitle: {
    fontSize: "1.25rem",
    fontWeight: 600,
    marginBottom: "8px",
  },
  featureText: {
    color: "#888",
    fontSize: "0.95rem",
    lineHeight: 1.5,
  },
  footer: {
    textAlign: "center",
    padding: "24px",
    color: "#666",
    fontSize: "0.85rem",
  },
};