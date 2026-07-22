import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div style={s.page}>
      <h1 style={s.title}>404</h1>
      <p style={s.text}>Page not found.</p>
      <Link to="/" style={s.link}>← Go home</Link>
    </div>
  );
}

const s: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "100vh", display: "flex", flexDirection: "column",
    alignItems: "center", justifyContent: "center", padding: "24px",
  },
  title: { fontSize: "2rem", fontWeight: 600, marginBottom: "8px" },
  text: { fontSize: "0.875rem", color: "#999", marginBottom: "16px" },
  link: { fontSize: "0.875rem", color: "#111", textDecoration: "none", fontWeight: 500 },
};