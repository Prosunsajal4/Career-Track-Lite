export default function DeleteModal({
  isOpen, onClose, onConfirm, title = "Delete?"
}: {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title?: string;
}) {
  if (!isOpen) return null;

  return (
    <div style={s.overlay} onClick={onClose}>
      <div style={s.modal} onClick={(e) => e.stopPropagation()}>
        <h3 style={s.title}>{title}</h3>
        <p style={s.text}>This action cannot be undone.</p>
        <div style={s.actions}>
          <button onClick={onClose} style={s.cancel}>Cancel</button>
          <button onClick={onConfirm} style={s.delete}>Delete</button>
        </div>
      </div>
    </div>
  );
}

const s: Record<string, React.CSSProperties> = {
  overlay: {
    position: "fixed", inset: 0, background: "rgba(0,0,0,0.3)",
    display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000,
  },
  modal: {
    background: "#fff", borderRadius: "8px", padding: "24px",
    maxWidth: "320px", width: "100%",
  },
  title: { fontSize: "0.875rem", fontWeight: 600, marginBottom: "4px" },
  text: { fontSize: "0.8125rem", color: "#666", marginBottom: "20px" },
  actions: { display: "flex", gap: "8px", justifyContent: "flex-end" },
  cancel: {
    background: "none", border: "1px solid #e5e5e5", padding: "6px 12px",
    borderRadius: "6px", fontSize: "0.8125rem", cursor: "pointer",
  },
  delete: {
    background: "#dc2626", color: "#fff", border: "none", padding: "6px 12px",
    borderRadius: "6px", fontSize: "0.8125rem", cursor: "pointer",
  },
};