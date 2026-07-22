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
    <div style={s.page}>
      <div style={s.container}>
        <Link to="/" style={s.back}>← Back</Link>
        <h1 style={s.title}>Create account</h1>
        <p style={s.subtitle}>Start tracking your job search.</p>

        {error && <div style={s.error}>{error}</div>}

        <form onSubmit={handleSubmit} style={s.form}>
          <div style={s.field}>
            <label style={s.label}>Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={s.input}
              required
            />
          </div>
          <div style={s.field}>
            <label style={s.label}>Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={s.input}
              required
            />
          </div>
          <div style={s.field}>
            <label style={s.label}>Confirm Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              style={s.input}
              required
            />
          </div>
          <button type="submit" style={s.btn} disabled={loading}>
            {loading ? "Creating..." : "Create Account"}
          </button>
        </form>

        <p style={s.footer}>
          Already have an account? <Link to="/login" style={s.link}>Sign in</Link>
        </p>
      </div>
    </div>
  );
}

const s: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "100vh", display: "flex", alignItems: "center",
    justifyContent: "center", padding: "24px",
  },
  container: { width: "100%", maxWidth: "320px" },
  back: { fontSize: "0.8125rem", color: "#999", textDecoration: "none", display: "inline-block", marginBottom: "32px" },
  title: { fontSize: "1.5rem", fontWeight: 600, marginBottom: "4px" },
  subtitle: { fontSize: "0.875rem", color: "#666", marginBottom: "32px" },
  form: { display: "flex", flexDirection: "column", gap: "16px" },
  field: { display: "flex", flexDirection: "column", gap: "4px" },
  label: { fontSize: "0.8125rem", fontWeight: 500 },
  input: {
    padding: "10px 12px", background: "#fafafa", border: "1px solid #e5e5e5",
    borderRadius: "6px", fontSize: "0.875rem", color: "#111", outline: "none",
  },
  btn: {
    background: "#111", color: "#fff", border: "none", padding: "10px",
    borderRadius: "6px", fontSize: "0.875rem", fontWeight: 500,
    cursor: "pointer", marginTop: "8px",
  },
  footer: { marginTop: "24px", fontSize: "0.8125rem", color: "#666", textAlign: "center" },
  link: { color: "#111", fontWeight: 500, textDecoration: "none" },
  error: {
    background: "#fef2f2", color: "#dc2626", padding: "10px 12px",
    borderRadius: "6px", fontSize: "0.8125rem", marginBottom: "16px",
  },
};