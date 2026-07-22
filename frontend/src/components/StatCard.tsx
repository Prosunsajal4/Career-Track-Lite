export default function StatCard({ title, value, icon }: { title: string; value: number; icon: string }) {
  return (
    <div style={styles.card}>
      <div style={styles.icon}>{icon}</div>
      <div style={styles.content}>
        <h3 style={styles.title}>{title}</h3>
        <p style={styles.value}>{value}</p>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  card: {
    background: "rgba(255,255,255,0.02)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "16px",
    padding: "24px",
    display: "flex",
    alignItems: "center",
    gap: "16px",
    boxShadow: "0 4px 6px -1px rgba(0,0,0,0.3)",
  },
  icon: {
    fontSize: "2rem",
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: "0.85rem",
    color: "#888",
    fontWeight: 500,
    marginBottom: "4px",
  },
  value: {
    fontSize: "1.75rem",
    fontWeight: 700,
  },
};