import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useApplications } from "../contexts/ApplicationContext";

const badgeStyle = (status: string): React.CSSProperties => ({
  fontSize: "0.6875rem", fontWeight: 500, padding: "2px 8px", borderRadius: "4px",
  background: status === "applied" ? "#eff6ff" : status === "interview" ? "#f0fdf4" : status === "offer" ? "#fefce8" : status === "rejected" ? "#fef2f2" : "#f5f5f5",
  color: status === "applied" ? "#2563eb" : status === "interview" ? "#16a34a" : status === "offer" ? "#d97706" : status === "rejected" ? "#dc2626" : "#666",
  textTransform: "capitalize",
});

export default function ApplicationsPage() {
  const { applications, deleteApplication } = useApplications();
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [showDelete, setShowDelete] = useState<{ id: string | null; company: string } | null>(null);

  useEffect(() => {
    setSearch(searchParams.get("search") || "");
    setStatusFilter(searchParams.get("status") || "all");
  }, [searchParams]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchParams({ search, status: statusFilter });
  };

  const filtered = applications?.filter(app => {
    const matchSearch = app.company.toLowerCase().includes(search.toLowerCase()) ||
                        app.title.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || app.status === statusFilter;
    return matchSearch && matchStatus;
  }) || [];

  const confirmDelete = () => {
    if (showDelete?.id) {
      deleteApplication(showDelete.id);
      setShowDelete(null);
    }
  };

  return (
    <div style={s.page}>
      <div style={s.header}>
        <h1 style={s.title}>Applications</h1>
        <Link to="/applications/new" style={s.btn}>+ Add</Link>
      </div>

      <form onSubmit={handleSearch} style={s.searchRow}>
        <input
          type="text"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={s.searchInput}
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          style={s.select}
        >
          <option value="all">All</option>
          <option value="saved">Saved</option>
          <option value="applied">Applied</option>
          <option value="interview">Interview</option>
          <option value="offer">Offer</option>
          <option value="rejected">Rejected</option>
        </select>
      </form>

      <div style={s.list}>
        {filtered.length > 0 ? (
          filtered.map((app: any) => (
            <div key={app.id} style={s.listItem}>
              <Link to={`/applications/${app.id}`} style={s.itemLink}>
                <div style={s.itemTitle}>{app.company}</div>
                <div style={s.itemSubtitle}>{app.title}</div>
              </Link>
              <div style={s.itemActions}>
                <span style={badgeStyle(app.status)}>{app.status}</span>
                <Link to={`/applications/${app.id}/edit`} style={s.editBtn}>Edit</Link>
                <button onClick={() => setShowDelete({ id: app.id, company: app.company })} style={s.deleteBtn}>×</button>
              </div>
            </div>
          ))
        ) : (
          <div style={s.empty}>
            <p style={s.emptyText}>No applications found.</p>
            <Link to="/applications/new" style={s.emptyLink}>Add your first →</Link>
          </div>
        )}
      </div>

      {showDelete && (
        <div style={s.modalOverlay} onClick={() => setShowDelete(null)}>
          <div style={s.modal} onClick={(e) => e.stopPropagation()}>
            <h3 style={s.modalTitle}>Delete?</h3>
            <p style={s.modalText}>Remove {showDelete.company} from your applications.</p>
            <div style={s.modalActions}>
              <button onClick={() => setShowDelete(null)} style={s.modalCancel}>Cancel</button>
              <button onClick={confirmDelete} style={s.modalDelete}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const s: Record<string, React.CSSProperties> = {
  page: { padding: "24px", maxWidth: "600px", margin: "0 auto" },
  header: {
    display: "flex", justifyContent: "space-between", alignItems: "center",
    marginBottom: "24px",
  },
  title: { fontSize: "1.25rem", fontWeight: 600 },
  btn: {
    background: "#111", color: "#fff", padding: "6px 12px",
    borderRadius: "6px", fontSize: "0.8125rem", fontWeight: 500, textDecoration: "none",
  },
  searchRow: { display: "flex", gap: "8px", marginBottom: "24px" },
  searchInput: {
    flex: 1, padding: "8px 12px", background: "#fafafa", border: "1px solid #e5e5e5",
    borderRadius: "6px", fontSize: "0.8125rem", outline: "none",
  },
  select: {
    padding: "8px 12px", background: "#fafafa", border: "1px solid #e5e5e5",
    borderRadius: "6px", fontSize: "0.8125rem", outline: "none", cursor: "pointer",
  },
  list: { display: "flex", flexDirection: "column" },
  listItem: {
    display: "flex", justifyContent: "space-between", alignItems: "center",
    padding: "12px 0", borderBottom: "1px solid #f0f0f0",
  },
  itemLink: { textDecoration: "none", flex: 1 },
  itemTitle: { fontSize: "0.875rem", fontWeight: 500, marginBottom: "2px" },
  itemSubtitle: { fontSize: "0.8125rem", color: "#999" },
  itemActions: { display: "flex", gap: "8px", alignItems: "center" },
  editBtn: { fontSize: "0.75rem", color: "#999", textDecoration: "none" },
  deleteBtn: {
    background: "none", border: "none", color: "#ccc", fontSize: "1rem",
    cursor: "pointer", padding: "0 4px", lineHeight: 1,
  },
  empty: { padding: "40px 0", textAlign: "center" },
  emptyText: { fontSize: "0.875rem", color: "#999", marginBottom: "8px" },
  emptyLink: { fontSize: "0.875rem", color: "#111", textDecoration: "none", fontWeight: 500 },
  modalOverlay: {
    position: "fixed", inset: 0, background: "rgba(0,0,0,0.3)",
    display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000,
  },
  modal: {
    background: "#fff", borderRadius: "8px", padding: "24px",
    maxWidth: "320px", width: "100%",
  },
  modalTitle: { fontSize: "0.875rem", fontWeight: 600, marginBottom: "4px" },
  modalText: { fontSize: "0.8125rem", color: "#666", marginBottom: "20px" },
  modalActions: { display: "flex", gap: "8px", justifyContent: "flex-end" },
  modalCancel: {
    background: "none", border: "1px solid #e5e5e5", padding: "6px 12px",
    borderRadius: "6px", fontSize: "0.8125rem", cursor: "pointer",
  },
  modalDelete: {
    background: "#dc2626", color: "#fff", border: "none", padding: "6px 12px",
    borderRadius: "6px", fontSize: "0.8125rem", cursor: "pointer",
  },
};