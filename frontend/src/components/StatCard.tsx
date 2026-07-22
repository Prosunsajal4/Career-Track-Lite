export default function StatCard({ title, value }: { title: string; value: number }) {
  return (
    <div style={s.card}>
      <span style={s.value}>{value}</span>
      <span style={s.label}>{title}</span>
    </div>
  );
}

const s: Record<string, React.CSSProperties> = {
  card: { display: "flex", flexDirection: "column" },
  value: { fontSize: "1.5rem", fontWeight: 600, lineHeight: 1 },
  label: { fontSize: "0.75rem", color: "#999", marginTop: "4px" },
};