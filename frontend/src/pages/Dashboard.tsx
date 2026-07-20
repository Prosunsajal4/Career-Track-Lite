import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import StatCard from "../components/StatCard";
import StatusBadge from "../components/StatusBadge";

interface Stats {
  total: number;
  saved: number;
  applied: number;
  assessment: number;
  interview: number;
  rejected: number;
  offer: number;
}

interface App {
  id: string;
  companyName: string;
  jobTitle: string;
  status: string;
  applicationDate: string;
}

export default function Dashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [recent, setRecent] = useState<App[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/dashboard/stats")
      .then((res) => {
        setStats(res.data.stats);
        setRecent(res.data.recent);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div style={styles.loading}>Loading...</div>;
  if (!stats) return <div style={styles.loading}>Failed to load dashboard</div>;

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1>Dashboard</h1>
        <Link to="/applications/new" style={styles.addBtn}>+ Add Application</Link>
      </div>

      <div style={styles.statsGrid}>
        <StatCard title="Total" value={stats.total} color="#3498db" />
        <StatCard title="Saved" value={stats.saved} color="#7f8c8d" />
        <StatCard title="Applied" value={stats.applied} color="#2980b9" />
        <StatCard title="Assessment" value={stats.assessment} color="#f39c12" />
        <StatCard title="Interview" value={stats.interview} color="#1abc9c" />
        <StatCard title="Rejected" value={stats.rejected} color="#e74c3c" />
        <StatCard title="Offer" value={stats.offer} color="#27ae60" />
      </div>

      <div style={styles.recentSection}>
        <h2>Recently Added</h2>
        {recent.length === 0 ? (
          <p style={styles.empty}>No applications yet. Add your first one!</p>
        ) : (
          <div style={styles.recentList}>
            {recent.map((app) => (
              <Link key={app.id} to={`/applications/${app.id}`} style={styles.recentItem}>
                <div>
                  <strong>{app.jobTitle}</strong>
                  <p style={styles.company}>{app.companyName}</p>
                </div>
                <StatusBadge status={app.status} />
              </Link>
            ))}
          </div>
        )}
      </div>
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
    marginBottom: "24px",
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
  statsGrid: {
    display: "flex",
    gap: "16px",
    flexWrap: "wrap",
    marginBottom: "32px",
  },
  recentSection: {
    background: "#fff",
    borderRadius: "8px",
    padding: "20px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
  },
  recentList: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  recentItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px",
    background: "#f8f9fa",
    borderRadius: "6px",
    textDecoration: "none",
    color: "#333",
  },
  company: {
    fontSize: "0.85rem",
    color: "#888",
    margin: "2px 0 0",
  },
  empty: {
    color: "#999",
    textAlign: "center",
    padding: "20px",
  },
  loading: {
    textAlign: "center",
    padding: "60px",
    color: "#999",
  },
};
