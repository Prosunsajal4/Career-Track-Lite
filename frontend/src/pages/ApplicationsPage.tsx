import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useApplications } from "../contexts/ApplicationContext";

export default function ApplicationsPage() {
  const { applications, deleteApplication } = useApplications();
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [deleteConfirm, setDeleteConfirm] = useState<{ id: string | null; company: string } | null>(null);

  useEffect(() => {
    const searchParam = searchParams.get("search") || "";
    const statusParam = searchParams.get("status") || "all";
    setSearch(searchParam);
    setStatusFilter(statusParam);
  }, [searchParams]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchParams({ search, status: statusFilter });
  };

  const filteredApps = applications?.filter(app => {
    const matchesSearch = app.company.toLowerCase().includes(search.toLowerCase()) ||
                          app.title.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || app.status === statusFilter;
    return matchesSearch && matchesStatus;
  }) || [];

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

  const handleDelete = (id: string, company: string) => {
    setDeleteConfirm({ id, company });
  };

  const confirmDelete = () => {
    if (deleteConfirm && deleteConfirm.id) {
      deleteApplication(deleteConfirm.id);
      setDeleteConfirm(null);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1 style={styles.title}>Applications</h1>
        <Link to="/applications/new" style={styles.btn}>Add Application</Link>
      </div>

      <div style={styles.filters}>
        <form onSubmit={handleSearch} style={styles.searchForm}>
          <input
            type="text"
            placeholder="Search by company or role..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={styles.searchInput}
          />
          <button type="submit" style={styles.searchBtn}>Search</button>
        </form>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          style={styles.select}
        >
          <option value="all">All Statuses</option>
          <option value="saved">Saved</option>
          <option value="applied">Applied</option>
          <option value="interview">Interview</option>
          <option value="offer">Offer</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      <div style={styles.grid}>
        {filteredApps.length > 0 ? (
          filteredApps.map((app: any) => (
            <div key={app.id} style={styles.card}>
              <div style={styles.cardHeader}>
                <div>
                  <h2 style={styles.company}>{app.company}</h2>
                  <p style={styles.titleText}>{app.title}</p>
                </div>
                <span style={{ ...styles.statusBadge, backgroundColor: getStatusColor(app.status) }}>
                  {app.status}
                </span>
              </div>
              <div style={styles.cardBody}>
                <div style={styles.infoRow}>
                  <span style={styles.infoLabel}>Location:</span>
                  <span style={styles.infoValue}>{app.location || "Remote"}</span>
                </div>
                <div style={styles.infoRow}>
                  <span style={styles.infoLabel}>Applied:</span>
                  <span style={styles.infoValue}>{new Date(app.appliedDate).toLocaleDateString()}</span>
                </div>
                <div style={styles.infoRow}>
                  <span style={styles.infoLabel}>Source:</span>
                  <span style={styles.infoValue}>{app.source}</span>
                </div>
              </div>
              <div style={styles.cardFooter}>
                <Link to={`/applications/${app.id}`} style={styles.link}>View Details</Link>
                <div style={styles.actions}>
                  <Link to={`/applications/${app.id}/edit`} style={styles.editLink}>Edit</Link>
                  <button onClick={() => handleDelete(app.id, app.company)} style={styles.deleteBtn}>Delete</button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div style={styles.emptyCard}>
            <p style={styles.emptyText}>No applications found</p>
            <Link to="/applications/new" style={styles.btnSecondary}>Add Your First Application</Link>
          </div>
        )}
      </div>

      {deleteConfirm && (
        <div style={styles.modalOverlay}>
          <div style={styles.modal}>
            <h3 style={styles.modalTitle}>Delete Application?</h3>
            <p style={styles.modalText}>Are you sure you want to delete the application for <strong>{deleteConfirm.company}</strong>? This action cannot be undone.</p>
            <div style={styles.modalActions}>
              <button onClick={() => setDeleteConfirm(null)} style={styles.modalBtnSecondary}>Cancel</button>
              <button onClick={confirmDelete} style={styles.modalBtn}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    padding: "24px",
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0a0a0a 0%, #111111 100%)",
    color: "#fafafa",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "32px",
    flexWrap: "wrap",
    gap: "16px",
  },
  title: {
    fontSize: "2rem",
    fontWeight: 800,
  },
  btn: {
    background: "#8b5cf6",
    color: "#fff",
    padding: "10px 24px",
    borderRadius: "12px",
    fontWeight: 600,
    textDecoration: "none",
    transition: "all 0.2s ease",
  },
  filters: {
    display: "flex",
    gap: "16px",
    marginBottom: "32px",
    flexWrap: "wrap",
  },
  searchForm: {
    display: "flex",
    gap: "8px",
    flex: 1,
    minWidth: "300px",
  },
  searchInput: {
    flex: 1,
    padding: "12px 16px",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "12px",
    color: "#fafafa",
    outline: "none",
  },
  searchBtn: {
    background: "rgba(255,255,255,0.05)",
    color: "#fff",
    border: "1px solid rgba(255,255,255,0.1)",
    padding: "12px 20px",
    borderRadius: "12px",
    cursor: "pointer",
    transition: "all 0.2s ease",
  },
  select: {
    padding: "12px 16px",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "12px",
    color: "#fafafa",
    outline: "none",
    cursor: "pointer",
    minWidth: "150px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
    gap: "20px",
  },
  card: {
    background: "rgba(255,255,255,0.02)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "16px",
    overflow: "hidden",
    boxShadow: "0 4px 6px -1px rgba(0,0,0,0.3)",
  },
  cardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    padding: "24px",
    borderBottom: "1px solid rgba(255,255,255,0.1)",
  },
  company: {
    fontSize: "1.25rem",
    fontWeight: 600,
    marginBottom: "4px",
  },
  titleText: {
    color: "#888",
    fontSize: "0.95rem",
  },
  statusBadge: {
    fontSize: "0.75rem",
    fontWeight: 600,
    padding: "6px 12px",
    borderRadius: "9999px",
    color: "#fff",
    textTransform: "capitalize",
  },
  cardBody: {
    padding: "0 24px 24px",
  },
  infoRow: {
    display: "flex",
    justifyContent: "space-between",
    padding: "8px 0",
    borderBottom: "1px solid rgba(255,255,255,0.05)",
  },
  infoLabel: {
    color: "#888",
  },
  infoValue: {
    fontWeight: 500,
  },
  cardFooter: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "24px",
    borderTop: "1px solid rgba(255,255,255,0.1)",
  },
  link: {
    color: "#8b5cf6",
    fontWeight: 600,
    textDecoration: "none",
  },
  actions: {
    display: "flex",
    gap: "12px",
    alignItems: "center",
  },
  editLink: {
    color: "#888",
    textDecoration: "none",
    fontWeight: 500,
  },
  deleteBtn: {
    color: "#ef4444",
    textDecoration: "none",
    fontWeight: 500,
    background: "none",
    border: "none",
    cursor: "pointer",
    padding: 0,
  },
  emptyCard: {
    padding: "48px",
    textAlign: "center",
    gridColumn: "1 / -1",
  },
  emptyText: {
    color: "#888",
    marginBottom: "16px",
  },
  btnSecondary: {
    background: "rgba(139, 92, 246, 0.1)",
    color: "#8b5cf6",
    padding: "10px 24px",
    borderRadius: "12px",
    fontWeight: 600,
    textDecoration: "none",
    border: "1px solid rgba(139, 92, 246, 0.3)",
  },
  modalOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "rgba(0,0,0,0.7)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
  },
  modal: {
    background: "rgba(255,255,255,0.02)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "16px",
    padding: "32px",
    maxWidth: "400px",
    width: "100%",
  },
  modalTitle: {
    fontSize: "1.25rem",
    fontWeight: 600,
    marginBottom: "12px",
  },
  modalText: {
    color: "#888",
    marginBottom: "24px",
  },
  modalActions: {
    display: "flex",
    gap: "12px",
    justifyContent: "flex-end",
  },
  modalBtnSecondary: {
    background: "rgba(255,255,255,0.05)",
    color: "#888",
    border: "1px solid rgba(255,255,255,0.1)",
    padding: "10px 20px",
    borderRadius: "12px",
    cursor: "pointer",
    fontWeight: 500,
  },
  modalBtn: {
    background: "#ef4444",
    color: "#fff",
    border: "none",
    padding: "10px 20px",
    borderRadius: "12px",
    cursor: "pointer",
    fontWeight: 600,
  },
};