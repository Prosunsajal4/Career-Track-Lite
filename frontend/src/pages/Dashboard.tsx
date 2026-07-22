import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { useApplications } from "../contexts/ApplicationContext";
import { useEffect, useState } from "react";

const badgeStyle = (status: string): React.CSSProperties => ({
  fontSize: "0.6875rem", fontWeight: 500, padding: "2px 8px", borderRadius: "4px",
  background: status === "applied" ? "#eff6ff" : status === "interview" ? "#f0fdf4" : status === "offer" ? "#fefce8" : status === "rejected" ? "#fef2f2" : "#f5f5f5",
  color: status === "applied" ? "#2563eb" : status === "interview" ? "#16a34a" : status === "offer" ? "#d97706" : status === "rejected" ? "#dc2626" : "#666",
  textTransform: "capitalize",
});

export default function Dashboard() {
  const { user, logout } = useAuth();
  const { applications, loading } = useApplications();
  const [stats, setStats] = useState({ total: 0, saved: 0, applied: 0, interview: 0, offer: 0, rejected: 0 });

  useEffect(() => {
    if (!loading && applications) {
      const counts = applications.reduce((acc: any, app: any) => {
        acc.total++;
        acc[app.status] = (acc[app.status] || 0) + 1;
        return acc;
      }, { total: 0, saved: 0, applied: 0, interview: 0, offer: 0, rejected: 0 });
      setStats(counts);
    }
  }, [applications, loading]);

  const recentApps = applications?.slice(0, 5) || [];

  return (
    <div style={s.page}>
      <div style={s.header}>
        <div>
          <h1 style={s.title}>Dashboard</h1>
          <p style={s.subtitle}>{user?.email?.split("@")[0]}</p>
        </div>
        <div style={s.headerActions}>
          <Link to="/applications/new" style={s.btn}>+ Add</Link>
          <button onClick={logout} style={s.logoutBtn}>Logout</button>
        </div>
      </div>

      <div style={s.stats}>
        <div style={s.stat}><span style={s.statValue}>{stats.total}</span><span style={s.statLabel}>Total</span></div>
        <div style={s.stat}><span style={s.statValue}>{stats.applied}</span><span style={s.statLabel}>Applied</span></div>
        <div style={s.stat}><span style={s.statValue}>{stats.interview}</span><span style={s.statLabel}>Interviews</span></div>
        <div style={s.stat}><span style={s.statValue}>{stats.offer}</span><span style={s.statLabel}>Offers</span></div>
        <div style={s.stat}><span style={s.statValue}>{stats.rejected}</span><span style={s.statLabel}>Rejected</span></div>
      </div>

      <div style={s.section}>
        <div style={s.sectionHeader}>
          <h2 style={s.sectionTitle}>Recent</h2>
          <Link to="/applications" style={s.viewAll}>View all →</Link>
        </div>

        {recentApps.length > 0 ? (
          <div style={s.list}>
            {recentApps.map((app: any) => (
              <Link to={`/applications/${app.id}`} key={app.id} style={s.listItem}>
                <div>
                  <div style={s.itemTitle}>{app.company}</div>
                  <div style={s.itemSubtitle}>{app.title}</div>
                </div>
                <span style={badgeStyle(app.status)}>{app.status}</span>
              </Link>
            ))}
          </div>
        ) : (
          <div style={s.empty}>
            <p style={s.emptyText}>No applications yet.</p>
            <Link to="/applications/new" style={s.emptyLink}>Add your first →</Link>
          </div>
        )}
      </div>
    </div>
  );
}

const s: Record<string, React.CSSProperties> = {
  page: { padding: "24px", maxWidth: "600px", margin: "0 auto" },
  header: {
    display: "flex", justifyContent: "space-between", alignItems: "flex-start",
    marginBottom: "32px",
  },
  title: { fontSize: "1.25rem", fontWeight: 600 },
  subtitle: { fontSize: "0.8125rem", color: "#999", marginTop: "2px" },
  headerActions: { display: "flex", gap: "8px", alignItems: "center" },
  btn: {
    background: "#111", color: "#fff", padding: "6px 12px",
    borderRadius: "6px", fontSize: "0.8125rem", fontWeight: 500, textDecoration: "none",
  },
  logoutBtn: {
    background: "none", border: "none", color: "#999", fontSize: "0.8125rem",
    cursor: "pointer", padding: "6px 8px",
  },
  stats: {
    display: "flex", gap: "24px", marginBottom: "40px",
    paddingBottom: "24px", borderBottom: "1px solid #e5e5e5",
  },
  stat: { display: "flex", flexDirection: "column" },
  statValue: { fontSize: "1.5rem", fontWeight: 600, lineHeight: 1 },
  statLabel: { fontSize: "0.75rem", color: "#999", marginTop: "4px" },
  section: { marginBottom: "32px" },
  sectionHeader: {
    display: "flex", justifyContent: "space-between", alignItems: "center",
    marginBottom: "12px",
  },
  sectionTitle: { fontSize: "0.8125rem", fontWeight: 500, color: "#999", textTransform: "uppercase", letterSpacing: "0.05em" },
  viewAll: { fontSize: "0.8125rem", color: "#999", textDecoration: "none" },
  list: { display: "flex", flexDirection: "column" },
  listItem: {
    display: "flex", justifyContent: "space-between", alignItems: "center",
    padding: "12px 0", borderBottom: "1px solid #f0f0f0", textDecoration: "none",
  },
  itemTitle: { fontSize: "0.875rem", fontWeight: 500 },
  itemSubtitle: { fontSize: "0.8125rem", color: "#999" },
  empty: { padding: "24px 0", textAlign: "center" },
  emptyText: { fontSize: "0.875rem", color: "#999", marginBottom: "8px" },
  emptyLink: { fontSize: "0.875rem", color: "#111", textDecoration: "none", fontWeight: 500 },
};