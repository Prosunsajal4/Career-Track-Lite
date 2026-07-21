interface Props {
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function DeleteModal({ message, onConfirm, onCancel }: Props) {
  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <h3 style={styles.title}>Confirm Delete</h3>
        <p style={styles.message}>{message}</p>
        <div style={styles.actions}>
          <button onClick={onCancel} style={styles.cancelBtn}>Cancel</button>
          <button onClick={onConfirm} style={styles.deleteBtn}>Delete</button>
        </div>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  },
  modal: {
    background: "#fff",
    borderRadius: "8px",
    padding: "24px",
    maxWidth: "400px",
    width: "90%",
  },
  title: {
    margin: "0 0 8px",
    fontSize: "1.1rem",
  },
  message: {
    color: "#666",
    fontSize: "0.95rem",
    marginBottom: "20px",
  },
  actions: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "10px",
  },
  cancelBtn: {
    padding: "8px 16px",
    border: "1px solid #ddd",
    borderRadius: "4px",
    background: "#fff",
    cursor: "pointer",
  },
  deleteBtn: {
    padding: "8px 16px",
    border: "none",
    borderRadius: "4px",
    background: "#e74c3c",
    color: "#fff",
    cursor: "pointer",
  },
};
