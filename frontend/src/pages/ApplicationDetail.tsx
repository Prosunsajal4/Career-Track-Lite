import { useParams, Link, useNavigate } from "react-router-dom";
import { useApplications } from "../contexts/ApplicationContext";

function timeAgo(dateString: string) {
  const date = new Date(dateString);
  const now = new Date();
  const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
  
  if (diffInHours < 1) return "just now";
  if (diffInHours < 24) return `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`;
  const diffInDays = Math.floor(diffInHours / 24);
  return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`;
}

export default function ApplicationDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { applications, deleteApplication } = useApplications();

  const app = applications?.find(a => a.id === id);

  if (!app || !id) {
    return (
      <div style={styles.page}>
        <div style={styles.container}>
          <p>Application not found</p>
          <Link to="/applications" style={styles.link}>Back to Applications</Link>
        </div>
      </div>
    );
  }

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

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this application?")) {
      deleteApplication(id);
      navigate("/applications");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.header}>
          <Link to="/applications" style={styles.backLink}>← Back to Applications</Link>
          <div style={styles.actions}>
            <Link to={`/applications/${id}/edit`} style={styles.editBtn}>Edit</Link>
            <button onClick={handleDelete} style={styles.deleteBtn}>Delete</button>
          </div>
        </div>

        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <div>
              <h1 style={styles.company}>{app.company}</h1>
              <p style={styles.title}>{app.title}</p>
            </div>
            <span style={{ ...styles.statusBadge, backgroundColor: getStatusColor(app.status) }}>
              {app.status}
            </span>
          </div>

          <div style={styles.cardBody}>
            <div style={styles.section}>
              <h2 style={styles.sectionTitle}>Details</h2>
              <div style={styles.detailsGrid}>
                <div style={styles.detailItem}>
                  <span style={styles.detailLabel}>Location</span>
                  <span style={styles.detailValue}>{app.location || "Remote"}</span>
                </div>
                <div style={styles.detailItem}>
                  <span style={styles.detailLabel}>Source</span>
                  <span style={styles.detailValue}>{app.source}</span>
                </div>
                <div style={styles.detailItem}>
                  <span style={styles.detailLabel}>Applied Date</span>
                  <span style={styles.detailValue}>{new Date(app.appliedDate).toLocaleDateString()}</span>
                </div>
                <div style={styles.detailItem}>
                  <span style={styles.detailLabel}>Created</span>
                  <span style={styles.detailValue}>{timeAgo(app.createdAt)}</span>
                </div>
              </div>
            </div>

            {app.link && (
              <div style={styles.section}>
                <h2 style={styles.sectionTitle}>Job Link</h2>
                <a href={app.link} target="_blank" rel="noopener noreferrer" style={styles.link}>
                  {app.link}
                </a>
              </div>
            )}

            {app.notes && (
              <div style={styles.section}>
                <h2 style={styles.sectionTitle}>Notes</h2>
                <div style={styles.notes}>{app.notes}</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0a0a0a 0%, #111111 100%)",
    padding: "24px",
    color: "#fafafa",
  },
  container: {
    maxWidth: "800px",
    margin: "0 auto",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "32px",
    flexWrap: "wrap",
    gap: "16px",
  },
  backLink: {
    color: "#8b5cf6",
    textDecoration: "none",
    fontWeight: 500,
  },
  actions: {
    display: "flex",
    gap: "12px",
    alignItems: "center",
  },
  editBtn: {
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.1)",
    color: "#fff",
    padding: "8px 16px",
    borderRadius: "8px",
    textDecoration: "none",
    fontWeight: 500,
    cursor: "pointer",
  },
  deleteBtn: {
    background: "rgba(239, 68, 68, 0.1)",
    border: "1px solid rgba(239, 68, 68, 0.3)",
    color: "#f87171",
    padding: "8px 16px",
    borderRadius: "8px",
    fontWeight: 500,
    cursor: "pointer",
  },
  card: {
    background: "rgba(255,255,255,0.02)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "16px",
    overflow: "hidden",
  },
  cardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    padding: "32px",
    borderBottom: "1px solid rgba(255,255,255,0.1)",
  },
  company: {
    fontSize: "1.75rem",
    fontWeight: 700,
    marginBottom: "4px",
  },
  title: {
    color: "#888",
    fontSize: "1.1rem",
  },
  statusBadge: {
    fontSize: "0.85rem",
    fontWeight: 600,
    padding: "8px 16px",
    borderRadius: "9999px",
    color: "#fff",
    textTransform: "capitalize",
  },
  cardBody: {
    padding: "32px",
  },
  section: {
    marginBottom: "24px",
  },
  sectionTitle: {
    fontSize: "1rem",
    fontWeight: 600,
    marginBottom: "16px",
    color: "#fff",
  },
  detailsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "16px",
  },
  detailItem: {
    display: "flex",
    flexDirection: "column",
  },
  detailLabel: {
    fontSize: "0.8rem",
    color: "#888",
    marginBottom: "4px",
  },
  detailValue: {
    color: "#fff",
  },
  notes: {
    background: "rgba(255,255,255,0.03)",
    padding: "16px",
    borderRadius: "8px",
    lineHeight: 1.6,
    whiteSpace: "pre-wrap",
  },
  link: {
    color: "#8b5cf6",
    textDecoration: "none",
    wordBreak: "break-all",
    display: "inline-block",
  },
};