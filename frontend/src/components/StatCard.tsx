import type { ReactNode } from "react";

interface Props {
  title: string;
  value: number | string;
  color?: string;
  icon?: ReactNode;
}

export default function StatCard({ title, value, color = "#3498db", icon }: Props) {
  return (
    <div style={{ ...styles.card, borderTop: `3px solid ${color}` }}>
      <div style={styles.header}>
        <span style={styles.title}>{title}</span>
        {icon && <span style={{ color }}>{icon}</span>}
      </div>
      <p style={{ ...styles.value, color }}>{value}</p>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  card: {
    background: "#fff",
    borderRadius: "8px",
    padding: "20px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
    minWidth: "140px",
    flex: "1",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "8px",
  },
  title: {
    fontSize: "0.85rem",
    color: "#666",
    fontWeight: 500,
  },
  value: {
    fontSize: "1.8rem",
    fontWeight: 700,
    margin: 0,
  },
};
