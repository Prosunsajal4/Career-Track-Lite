import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import StatusBadge from "../components/StatusBadge";
import DeleteModal from "../components/DeleteModal";

interface App {
  id: string;
  companyName: string;
  jobTitle: string;
  source: string;
  status: string;
  applicationDate: string;
}

export default function ApplicationsPage() {
  const [apps, setApps] = useState<App[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [sourceFilter, setSourceFilter] = useState("");
  const [sort, setSort] = useState("newest");
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const fetchApps = () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (statusFilter) params.set("status", statusFilter);
    if (sourceFilter) params.set("source", sourceFilter);
    params.set("sort", sort);

    api.get(`/applications?${params.toString()}`)
      .then((res) => setApps(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchApps();
  }, [statusFilter, sourceFilter, sort]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchApps();
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    await api.delete(`/applications/${deleteId}`);
    setApps(apps.filter((a) => a.id !== deleteId));
    setDeleteId(null);
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1>Applications</h1>
        <Link to="/applications/new" style={styles.addBtn}>+ Add New</Link>
      </div>

      <div style={styles.filters}>
        <form onSubmit={handleSearch} style={styles.searchForm}>
          <input
            type="text"
            placeholder="Search by company or title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={styles.searchInput}
          />
          <button type="submit" style={styles.searchBtn}>Search</button>
        </form>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} style={styles.select}>
          <option value="">All Status</option>
          <option>Saved</option>
          <option>Applied</option>
          <option>Assessment</option>
          <option>Interview</option>
          <option>Rejected</option>
          <option>Offer</option>
        </select>
        <select value={sourceFilter} onChange={(e) => setSourceFilter(e.target.value)} style={styles.select}>
          <option value="">All Sources</option>
          <option>LinkedIn</option>
          <option>Bdjobs</option>
          <option>Indeed</option>
          <option>Wellfound</option>
          <option>Facebook</option>
          <option>Referral</option>
          <option>Other</option>
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value)} style={styles.select}>
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
        </select>
      </div>

      {loading ? (
        <p style={styles.empty}>Loading...</p>
      ) : apps.length === 0 ? (
        <p style={styles.empty}>No applications found. Add your first one!</p>
      ) : (
        <div style={styles.list}>
          {apps.map((app) => (
            <div key={app.id} style={styles.card}>
              <div style={styles.cardBody}>
                <div>
                  <Link to={`/applications/${app.id}`} style={styles.cardTitle}>{app.jobTitle}</Link>
                  <p style={styles.company}>{app.companyName}</p>
                  <p style={styles.meta}>{app.source} · {new Date(app.applicationDate).toLocaleDateString()}</p>
                </div>
                <div style={styles.cardActions}>
                  <StatusBadge status={app.status} />
                  <Link to={`/applications/${app.id}/edit`} style={styles.editBtn}>Edit</Link>
                  <button onClick={() => setDeleteId(app.id)} style={styles.delBtn}>Delete</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {deleteId && (
        <DeleteModal
          message="Are you sure you want to delete this application?"
          onConfirm={handleDelete}
          onCancel={() => setDeleteId(null)}
        />
      )}
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    maxWidth: "1000px",
    margin: "0 auto",
    padding: "24px",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  },
  addBtn: {
    background: "#27ae60",
    color: "#fff",
    border: "none",
    padding: "8px 16px",
    borderRadius: "4px",
    textDecoration: "none",
    fontSize: "0.9rem",
    fontWeight: 600,
  },
  filters: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
    marginBottom: "20px",
  },
  searchForm: {
    display: "flex",
    gap: "6px",
    flex: "1",
    minWidth: "200px",
  },
  searchInput: {
    flex: 1,
    padding: "8px 12px",
    border: "1px solid #ddd",
    borderRadius: "4px",
    fontSize: "0.9rem",
  },
  searchBtn: {
    padding: "8px 14px",
    background: "#3498db",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
  select: {
    padding: "8px 10px",
    border: "1px solid #ddd",
    borderRadius: "4px",
    fontSize: "0.85rem",
  },
  list: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  card: {
    background: "#fff",
    borderRadius: "8px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
  },
  cardBody: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "16px",
    flexWrap: "wrap",
    gap: "12px",
  },
  cardTitle: {
    fontSize: "1rem",
    fontWeight: 600,
    color: "#333",
    textDecoration: "none",
  },
  company: {
    fontSize: "0.85rem",
    color: "#888",
    margin: "2px 0",
  },
  meta: {
    fontSize: "0.8rem",
    color: "#aaa",
    margin: "4px 0 0",
  },
  cardActions: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  editBtn: {
    padding: "4px 10px",
    border: "1px solid #3498db",
    color: "#3498db",
    borderRadius: "4px",
    textDecoration: "none",
    fontSize: "0.8rem",
  },
  delBtn: {
    padding: "4px 10px",
    border: "1px solid #e74c3c",
    color: "#e74c3c",
    borderRadius: "4px",
    background: "transparent",
    cursor: "pointer",
    fontSize: "0.8rem",
  },
  empty: {
    textAlign: "center",
    color: "#999",
    padding: "40px",
  },
};
