export default function StatusBadge({ status }: { status: string }) {
  const colors: Record<string, { bg: string; color: string }> = {
    saved: { bg: "#f5f5f5", color: "#666" },
    applied: { bg: "#eff6ff", color: "#2563eb" },
    interview: { bg: "#f0fdf4", color: "#16a34a" },
    offer: { bg: "#fefce8", color: "#d97706" },
    rejected: { bg: "#fef2f2", color: "#dc2626" },
  };
  const c = colors[status] || colors.saved;

  return (
    <span style={{
      fontSize: "0.6875rem", fontWeight: 500, padding: "2px 8px",
      borderRadius: "4px", background: c.bg, color: c.color,
      textTransform: "capitalize",
    }}>
      {status}
    </span>
  );
}