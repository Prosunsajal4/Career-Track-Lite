import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.brand}>CareerTrack Lite</Link>
      <div style={styles.links}>
        {user ? (
          <>
            <Link to="/dashboard" style={styles.link}>Dashboard</Link>
            <Link to="/applications" style={styles.link}>Applications</Link>
            <Link to="/ai" style={styles.link}>AI Analyzer</Link>
            <span style={styles.user}>{user.name}</span>
            <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" style={styles.link}>Login</Link>
            <Link to="/register" style={styles.registerBtn}>Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}

const styles: Record<string, React.CSSProperties> = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 24px",
    background: "#1a1a2e",
    color: "#fff",
  },
  brand: {
    fontSize: "1.2rem",
    fontWeight: 700,
    color: "#fff",
    textDecoration: "none",
  },
  links: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
  },
  link: {
    color: "#ccc",
    textDecoration: "none",
    fontSize: "0.95rem",
  },
  user: {
    color: "#aaa",
    fontSize: "0.9rem",
  },
  logoutBtn: {
    background: "transparent",
    border: "1px solid #e74c3c",
    color: "#e74c3c",
    padding: "6px 14px",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "0.9rem",
  },
  registerBtn: {
    background: "#3498db",
    border: "none",
    color: "#fff",
    padding: "6px 14px",
    borderRadius: "4px",
    textDecoration: "none",
    fontSize: "0.9rem",
  },
};
