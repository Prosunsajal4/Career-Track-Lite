import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import api from "../services/api";
import StatusBadge from "../components/StatusBadge";
import DeleteModal from "../components/DeleteModal";

interface App {
  id: string;
  companyName: string;
  jobTitle: string;
  jobUrl: string | null;
  source: string;
  status: string;
  applicationDate: string;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
}

export default function ApplicationDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [app, setApp] = useState<App | null>(null);
  const [loading, setLoading] = useState(true);
  const [showDelete, setShowDelete] = useState(false);

  useEffect(() => {
    api.get(`/applications/${id}`)
      .then((res) => setApp(res.data))
      .catch(() => navigate("/applications"))
      .finally(() => setLoading(false));
  }, [id, navigate]);

  const handleDelete = async () => {
    await api.delete(`/applications/${id}`);
    navigate("/applications");
  };

  if (loading) return <div style={styles.loading}>Loading...</div>;
  if (!app) return null;

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.topRow}>
          <Link to="/applications" style={styles.back}>&larr; Back</Link>
          <div style={styles.actions}>
            <Link to={`/applications/${app.id}/edit`} style={styles.editBtn}>Edit</Link>
            <button onClick={() => setShowDelete(true)} style={styles.delBtn}>Delete</button>
          </div>
        </div>

        <h1 style={styles.title}>{app.jobTitle}</h1>
        <p style={styles.company}>{app.companyName}</p>
        <StatusBadge status={app.status} />

        <div style={styles.info}>
          <div style={styles.row}>
            <span style={styles.label}>Source</span>
            <span>{app.source}</span>
          </div>
          <div style={styles.row}>
            <span style={styles.label}>Applied On</span>
            <span>{new Date(app.applicationDate).toLocaleDateString()}</span>
          </div>
          {app.jobUrl && (
            <div style={styles.row}>
              <span style={styles.label}>Job URL</span>
              <a href={app.jobUrl} target="_blank" rel="noopener noreferrer" style={styles.link}>{app.jobUrl}</a>
            </div>
          )}
          <div style={styles.row}>
            <span style={styles.label}>Created</span>
            <span>{new Date(app.createdAt).toLocaleString()}</span>
          </div>
          <div style={styles.row}>
            <span style={styles.label}>Updated</span>
            <span>{new Date(app.updatedAt).toLocaleString()}</span>
          </div>
        </div>

        {app.notes && (
          <div style={styles.notesSection}>
            <h3>Notes</h3>
            <p style={styles.notes}>{app.notes}</p>
          </div>
        )}
      </div>

      {showDelete && (
        <DeleteModal
          message="Are you sure you want to delete this application?"
          onConfirm={handleDelete}
          onCancel={() => setShowDelete(false)}
        />
      )}
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "calc(100vh - 52px)",
    display: "flex",
    justifyContent: "center",
    padding: "40px 20px",
    background: "#f5f6fa",
  },
  card: {
    background: "#fff",
    padding: "32px",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    width: "100%",
    maxWidth: "600px",
  },
  topRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  },
  back: {
    color: "#3498db",
    textDecoration: "none",
    fontSize: "0.9rem",
  },
  actions: {
    display: "flex",
    gap: "8px",
  },
  editBtn: {
    padding: "6px 14px",
    border: "1px solid #3498db",
    color: "#3498db",
    borderRadius: "4px",
    textDecoration: "none",
    fontSize: "0.85rem",
  },
  delBtn: {
    padding: "6px 14px",
    border: "1px solid #e74c3c",
    color: "#e74c3c",
    borderRadius: "4px",
    background: "transparent",
    cursor: "pointer",
    fontSize: "0.85rem",
  },
  title: {
    fontSize: "1.5rem",
    marginBottom: "4px",
  },
  company: {
    color: "#888",
    marginBottom: "12px",
  },
  info: {
    marginTop: "24px",
    borderTop: "1px solid #eee",
    paddingTop: "16px",
  },
  row: {
    display: "flex",
    justifyContent: "space-between",
    padding: "8px 0",
    borderBottom: "1px solid #f5f5f5",
  },
  label: {
    color: "#888",
    fontSize: "0.9rem",
  },
  link: {
    color: "#3498db",
    fontSize: "0.85rem",
    wordBreak: "break-all",
  },
  notesSection: {
    marginTop: "20px",
    borderTop: "1px solid #eee",
    paddingTop: "16px",
  },
  notes: {
    color: "#555",
    lineHeight: 1.6,
    whiteSpace: "pre-wrap",
  },
  loading: {
    textAlign: "center",
    padding: "60px",
    color: "#999",
  },
};
