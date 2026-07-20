import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div style={styles.container}>
      <h1 style={styles.code}>404</h1>
      <p style={styles.text}>Page not found</p>
      <Link to="/" style={styles.link}>Go Home</Link>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    textAlign: "center",
    padding: "80px 20px",
  },
  code: {
    fontSize: "4rem",
    color: "#ddd",
    marginBottom: "8px",
  },
  text: {
    color: "#999",
    fontSize: "1.1rem",
    marginBottom: "20px",
  },
  link: {
    color: "#3498db",
    textDecoration: "none",
    fontSize: "1rem",
  },
};
