import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function LandingPage() {
  const { user } = useAuth();

  return (
    <div style={s.page}>
      <nav style={s.nav}>
        <div style={s.logo}>CareerTrack</div>
        <div style={s.navLinks}>
          {user ? (
            <Link to="/dashboard" style={s.navLink}>Dashboard</Link>
          ) : (
            <>
              <Link to="/login" style={s.navLink}>Login</Link>
              <Link to="/register" style={s.navBtn}>Sign Up</Link>
            </>
          )}
        </div>
      </nav>

      <main style={s.main}>
        <div style={s.hero}>
          <h1 style={s.title}>Track your job applications.<br />Nothing fancy. Just works.</h1>
          <p style={s.subtitle}>Simple tool to manage your job search. Add applications, track status, stay organized.</p>
          <div style={s.actions}>
            {user ? (
              <Link to="/dashboard" style={s.btn}>Go to Dashboard</Link>
            ) : (
              <Link to="/register" style={s.btn}>Get Started</Link>
            )}
          </div>
        </div>

        <div style={s.features}>
          <div style={s.feature}>
            <div style={s.featureIcon}>→</div>
            <h3 style={s.featureTitle}>Add & Track</h3>
            <p style={s.featureText}>Log every application with company, role, and status.</p>
          </div>
          <div style={s.feature}>
            <div style={s.featureIcon}>↓</div>
            <h3 style={s.featureTitle}>Filter & Search</h3>
            <p style={s.featureText}>Find any application by name, role, or status.</p>
          </div>
          <div style={s.feature}>
            <div style={s.featureIcon}>×</div>
            <h3 style={s.featureTitle}>Stay Organized</h3>
            <p style={s.featureText}>Never lose track of where you applied.</p>
          </div>
        </div>
      </main>

      <footer style={s.footer}>© 2026 CareerTrack</footer>
    </div>
  );
}

const s: Record<string, React.CSSProperties> = {
  page: { minHeight: "100vh", display: "flex", flexDirection: "column" },
  nav: {
    display: "flex", justifyContent: "space-between", alignItems: "center",
    padding: "16px 24px", borderBottom: "1px solid #e5e5e5",
  },
  logo: { fontWeight: 600, fontSize: "1rem" },
  navLinks: { display: "flex", gap: "16px", alignItems: "center" },
  navLink: { fontSize: "0.875rem", color: "#666", textDecoration: "none" },
  navBtn: {
    fontSize: "0.875rem", background: "#111", color: "#fff",
    padding: "8px 16px", borderRadius: "6px", textDecoration: "none",
  },
  main: { flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: "80px 24px" },
  hero: { maxWidth: "600px", margin: "0 auto", textAlign: "center" },
  title: { fontSize: "2.5rem", fontWeight: 700, lineHeight: 1.2, marginBottom: "16px", letterSpacing: "-0.02em" },
  subtitle: { fontSize: "1rem", color: "#666", marginBottom: "32px", lineHeight: 1.6 },
  actions: { display: "flex", gap: "12px", justifyContent: "center" },
  btn: {
    background: "#111", color: "#fff", padding: "12px 24px",
    borderRadius: "6px", fontSize: "0.875rem", fontWeight: 500, textDecoration: "none",
  },
  features: {
    display: "flex", gap: "48px", justifyContent: "center",
    marginTop: "80px", maxWidth: "900px", margin: "80px auto 0",
  },
  feature: { flex: 1, textAlign: "center" },
  featureIcon: { fontSize: "1.5rem", marginBottom: "12px", color: "#999" },
  featureTitle: { fontSize: "0.875rem", fontWeight: 600, marginBottom: "8px" },
  featureText: { fontSize: "0.8125rem", color: "#666", lineHeight: 1.5 },
  footer: {
    padding: "24px", textAlign: "center", borderTop: "1px solid #e5e5e5",
    fontSize: "0.75rem", color: "#999",
  },
};