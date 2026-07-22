export default function StatusBadge({ status }: { status: string }) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "saved": return "#a3a3a3";
      case "applied": return "#0ea5e9";
      case "interview": return "#22c55e";
      case "offer": return "#f59e0b";
      case "rejected": return "#ef4444";
      default: return "#a3a3a3";
    }
  };

  return (
    <span style={{
      fontSize: "0.75rem",
      fontWeight: 600,
      padding: "4px 12px",
      borderRadius: "9999px",
      backgroundColor: getStatusColor(status),
      color: "#fff",
      textTransform: "capitalize",
    }}>
      {status}
    </span>
  );
}