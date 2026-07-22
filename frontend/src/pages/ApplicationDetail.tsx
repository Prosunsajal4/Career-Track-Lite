import { useParams, Link, useNavigate } from "react-router-dom";
import { useApplications } from "../contexts/ApplicationContext";

const badgeStyle = (status: string): React.CSSProperties => ({
  fontSize: "0.6875rem", fontWeight: 500, padding: "2px 8px", borderRadius: "4px",
  background: status === "applied" ? "#eff6ff" : status === "interview" ? "#f0fdf4" : status === "offer" ? "#fefce8" : status === "rejected" ? "#fef2f2" : "#f5f5f5",
  color: status === "applied" ? "#2563eb" : status === "interview" ? "#16a34a" : status === "offer" ? "#d97706" : status === "rejected" ? "#dc2626" : "#666",
  textTransform: "capitalize",
});

export default function ApplicationDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { applications, deleteApplication } = useApplications();
  const app = applications?.find(a => a.id === id);

  if (!app || !id) {
    return (
      <div style={s.page}>
        <div style={s.container}>
          <p style={{ color: "#999" }}>Application not found.</p>
          <Link to="/applications" style={s.back}>← Back</Link>
        </div>
      </div>
    );
  }

  const handleDelete = () => {
    if (window.confirm("Delete this application?")) {
      deleteApplication(id);
      navigate("/applications");
    }
  };

  return (
    <div style={s.page}>
      <div style={s.container}>
        <button onClick={() => navigate(-1)} style={s.back}>← Back</button>

        <div style={s.header}>
          <div>
            <h1 style={s.company}>{app.company}</h1>
            <p style={s.title}>{app.title}</p>
          </div>
          <span style={badgeStyle(app.status)}>{app.status}</span>
        </div>

        <div style={s.details}>
          <div style={s.detail}>
            <span style={s.detailLabel}>Location</span>
            <span style={s.detailValue}>{app.location || "—"}</span>
          </div>
          <div style={s.detail}>
            <span style={s.detailLabel}>Source</span>
            <span style={s.detailValue}>{app.source}</span>
          </div>
          <div style={s.detail}>
            <span style={s.detailLabel}>Applied</span>
            <span style={s.detailValue}>{new Date(app.appliedDate).toLocaleDateString()}</span>
          </div>
        </div>

        {app.link && (
          <div style={s.section}>
            <span style={s.detailLabel}>Link</span>
            <a href={app.link} target="_blank" rel="noopener noreferrer" style={s.link}>
              {app.link}
            </a>
          </div>
        )}

        {app.notes && (
          <div style={s.section}>
            <span style={s.detailLabel}>Notes</span>
            <p style={s.notes}>{app.notes}</p>
          </div>
        )}

        <div style={s.actions}>
          <Link to={`/applications/${id}/edit`} style={s.editBtn}>Edit</Link>
          <button onClick={handleDelete} style={s.deleteBtn}>Delete</button>
        </div>
      </div>
    </div>
  );
}

const s: Record<string, React.CSSProperties> = {
  page: { padding: "24px", maxWidth: "480px", margin: "0 auto" },
  container: {},
  back: { background: "none", border: "none", color: "#999", fontSize: "0.8125rem", cursor: "pointer", padding: 0, marginBottom: "16px", display: "block" },
  header: {
    display: "flex", justifyContent: "space-between", alignItems: "flex-start",
    marginBottom: "24px", paddingBottom: "16px", borderBottom: "1px solid #e5e5e5",
  },
  company: { fontSize: "1.25rem", fontWeight: 600, marginBottom: "2px" },
  title: { fontSize: "0.875rem", color: "#666" },
  details: {
    display: "flex", gap: "24px", marginBottom: "24px",
    paddingBottom: "16px", borderBottom: "1px solid #f0f0f0",
  },
  detail: { display: "flex", flexDirection: "column" },
  detailLabel: { fontSize: "0.75rem", color: "#999", marginBottom: "2px" },
  detailValue: { fontSize: "0.8125rem", fontWeight: 500 },
  section: { marginBottom: "16px" },
  link: { fontSize: "0.8125rem", color: "#2563eb", textDecoration: "none", wordBreak: "break-all", display: "block" },
  notes: { fontSize: "0.8125rem", color: "#666", lineHeight: 1.6, whiteSpace: "pre-wrap" },
  actions: {
    display: "flex", gap: "8px", marginTop: "24px",
    paddingTop: "16px", borderTop: "1px solid #e5e5e5",
  },
  editBtn: {
    background: "#fafafa", border: "1px solid #e5e5e5", padding: "8px 16px",
    borderRadius: "6px", fontSize: "0.8125rem", textDecoration: "none", color: "#111",
  },
  deleteBtn: {
    background: "none", border: "none", padding: "8px 12px",
    fontSize: "0.8125rem", color: "#dc2626", cursor: "pointer",
  },
};