import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();
  const isAuth = location.pathname !== "/" && !location.pathname.startsWith("/login") && !location.pathname.startsWith("/register");

  if (!isAuth) return null;

  return (
    <nav style={styles.nav}>
      <Link to="/dashboard" style={styles.logo}>
        <span style={styles.logoMark}>C</span>
        <span style={styles.logoText}>CareerTrack</span>
        <span style={styles.logoSub}>Lite</span>
      </Link>
      <div style={styles.links}>
        <Link to="/dashboard" style={location.pathname === "/dashboard" ? styles.linkActive : styles.link}>Dashboard</Link>
        <Link to="/applications" style={location.pathname === "/applications" ? styles.linkActive : styles.link}>Applications</Link>
        <Link to="/ai" style={location.pathname === "/ai" ? styles.linkActive : styles.link}>AI Analyzer</Link>
      </div>
    </nav>
  );
}

const styles: Record<string, React.CSSProperties> = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "16px 24px",
    background: "rgba(255,255,255,0.02)",
    borderBottom: "1px solid rgba(255,255,255,0.1)",
    position: "sticky",
    top: 0,
    zIndex: 100,
  },
  logo: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    textDecoration: "none",
  },
  logoMark: {
    fontSize: "1.5rem",
    fontWeight: "800",
  },
  logoText: {
    fontSize: "1.5rem",
    fontWeight: "700",
    color: "#fff",
  },
  logoSub: {
    fontSize: "1rem",
    color: "#8b5cf6",
    fontWeight: "400",
  },
  links: {
    display: "flex",
    gap: "24px",
  },
  link: {
    color: "#888",
    textDecoration: "none",
    fontWeight: 500,
    transition: "color 0.2s",
  },
  linkActive: {
    color: "#8b5cf6",
    textDecoration: "none",
    fontWeight: 600,
  },
};