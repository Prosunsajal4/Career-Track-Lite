import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.content}>
          <h1 style={styles.title}>404</h1>
          <p style={styles.subtitle}>Page Not Found</p>
          <p style={styles.text}>The page you're looking for doesn't exist.</p>
          <Link to="/" style={styles.btn}>Go Home</Link>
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
    maxWidth: "500px",
    margin: "0 auto",
    textAlign: "center",
  },
  title: {
    fontSize: "4rem",
    fontWeight: 800,
    color: "#8b5cf6",
    marginBottom: "16px",
  },
  subtitle: {
    fontSize: "1.5rem",
    fontWeight: 600,
    marginBottom: "16px",
  },
  text: {
    color: "#888",
    marginBottom: "32px",
  },
  btn: {
    background: "#8b5cf6",
    color: "#fff",
    padding: "12px 28px",
    borderRadius: "12px",
    fontWeight: 600,
    textDecoration: "none",
    transition: "all 0.2s ease",
  },
};