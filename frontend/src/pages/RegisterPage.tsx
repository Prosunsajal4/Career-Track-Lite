import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    setLoading(true);
    setError("");
    try {
      await register(email, password);
      navigate("/dashboard");
    } catch (err: any) {
      setError(err.message || "Registration failed");
    }
    setLoading(false);
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.logo}>
          <span style={styles.logoMark}>C</span>
          <span style={styles.logoText}>CareerTrack</span>
          <span style={styles.logoSub}>Lite</span>
        </div>
        <div style={styles.card}>
          <h1 style={styles.title}>Create Account</h1>
          <p style={styles.subtitle}>Start tracking your job search today</p>
          {error && <div style={styles.error}>{error}</div>}
          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.field}>
              <label style={styles.label}>Email</label>
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={styles.input}
                required
              />
            </div>
            <div style={styles.field}>
              <label style={styles.label}>Password</label>
              <input
                type="password"
                placeholder="Create a password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={styles.input}
                required
              />
            </div>
            <div style={styles.field}>
              <label style={styles.label}>Confirm Password</label>
              <input
                type="password"
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                style={styles.input}
                required
              />
            </div>
            <button type="submit" style={styles.btn} disabled={loading}>
              {loading ? "Creating Account..." : "Create Account"}
            </button>
          </form>
          <div style={styles.footer}>
            <p>Already have an account?</p>
            <Link to="/login" style={styles.link}>Sign in</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0a0a0a 0%, #111111 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "24px",
  },
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "32px",
    maxWidth: "500px",
    width: "100%",
  },
  logo: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    justifyContent: "center",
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
  card: {
    background: "rgba(255,255,255,0.02)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "20px",
    padding: "48px 32px",
    width: "100%",
    boxShadow: "0 25px 50px -12px rgba(0,0,0,0.5)",
  },
  title: {
    fontSize: "2rem",
    fontWeight: 800,
    textAlign: "center",
    marginBottom: "8px",
  },
  subtitle: {
    fontSize: "1rem",
    color: "#888",
    textAlign: "center",
    marginBottom: "32px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "24px",
  },
  field: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },
  label: {
    fontSize: "0.9rem",
    fontWeight: 500,
    color: "#fff",
  },
  input: {
    padding: "14px 16px",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "12px",
    color: "#fafafa",
    fontSize: "1rem",
    outline: "none",
    transition: "border-color 0.2s",
  },
  btn: {
    background: "#8b5cf6",
    color: "#fff",
    padding: "14px",
    borderRadius: "12px",
    fontWeight: 600,
    fontSize: "1rem",
    transition: "all 0.2s ease",
    cursor: "pointer",
  },
  footer: {
    marginTop: "24px",
    paddingTop: "24px",
    borderTop: "1px solid rgba(255,255,255,0.1)",
    display: "flex",
    alignItems: "center",
    gap: "8px",
    justifyContent: "center",
  },
  link: {
    color: "#8b5cf6",
    fontWeight: 600,
    textDecoration: "none",
  },
  error: {
    background: "rgba(239, 68, 68, 0.1)",
    border: "1px solid rgba(239, 68, 68, 0.3)",
    color: "#f87171",
    padding: "12px",
    borderRadius: "12px",
    marginBottom: "24px",
    textAlign: "center",
  },
};