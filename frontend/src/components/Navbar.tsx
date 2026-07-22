import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();
  const isAuth = location.pathname !== "/" && !location.pathname.startsWith("/login") && !location.pathname.startsWith("/register");

  if (!isAuth) return null;

  return (
    <nav style={s.nav}>
      <Link to="/dashboard" style={s.logo}>CareerTrack</Link>
      <div style={s.links}>
        <Link to="/dashboard" style={location.pathname === "/dashboard" ? s.linkActive : s.link}>Dashboard</Link>
        <Link to="/applications" style={location.pathname === "/applications" ? s.linkActive : s.link}>Applications</Link>
        <Link to="/ai" style={location.pathname === "/ai" ? s.linkActive : s.link}>AI</Link>
      </div>
    </nav>
  );
}

const s: Record<string, React.CSSProperties> = {
  nav: {
    display: "flex", justifyContent: "space-between", alignItems: "center",
    padding: "12px 24px", borderBottom: "1px solid #e5e5e5",
    position: "sticky", top: 0, background: "#fff", zIndex: 100,
  },
  logo: { fontWeight: 600, fontSize: "0.875rem", textDecoration: "none" },
  links: { display: "flex", gap: "24px" },
  link: { fontSize: "0.8125rem", color: "#999", textDecoration: "none", fontWeight: 500 },
  linkActive: { fontSize: "0.8125rem", color: "#111", textDecoration: "none", fontWeight: 500 },
};