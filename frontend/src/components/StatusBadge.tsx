const statusColors: Record<string, { bg: string; text: string }> = {
  Saved: { bg: "#ecf0f1", text: "#7f8c8d" },
  Applied: { bg: "#ebf5fb", text: "#2980b9" },
  Assessment: { bg: "#fef9e7", text: "#f39c12" },
  Interview: { bg: "#e8f8f5", text: "#1abc9c" },
  Rejected: { bg: "#fdedec", text: "#e74c3c" },
  Offer: { bg: "#eafaf1", text: "#27ae60" },
};

interface Props {
  status: string;
}

export default function StatusBadge({ status }: Props) {
  const colors = statusColors[status] || statusColors.Saved;

  return (
    <span
      style={{
        display: "inline-block",
        padding: "4px 10px",
        borderRadius: "12px",
        fontSize: "0.78rem",
        fontWeight: 600,
        background: colors.bg,
        color: colors.text,
      }}
    >
      {status}
    </span>
  );
}
