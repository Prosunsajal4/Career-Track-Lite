import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { useApplications } from "../contexts/ApplicationContext";
import { useEffect, useState } from "react";

export default function Dashboard() {
  const { user } = useAuth();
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
    <div style={styles.page}>
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Dashboard</h1>
          <p style={styles.greeting}>Welcome back, {user?.email?.split("@")[0] || "User"}!</p>
        </div>
        <Link to="/applications/new" style={styles.btn}>
          Add Application
        </Link>
      </div>

      <div style={styles.statsGrid}>
        <StatCard title="Total Applications" value={stats.total} icon="📊" color="#8b5cf6" />
        <StatCard title="Saved" value={stats.saved} icon="💾" color="#a855f7" />
        <StatCard title="Applied" value={stats.applied} icon="📤" color="#0ea5e9" />
        <StatCard title="Interviews" value={stats.interview} icon="💼" color="#22c55e" />
        <StatCard title="Offers" value={stats.offer} icon="🎉" color="#f59e0b" />
        <StatCard title="Rejected" value={stats.rejected} icon="❌" color="#ef4444" />
      </div>

      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Recent Applications</h2>
        <div style={styles.recentGrid}>
          {recentApps.length > 0 ? (
            recentApps.map((app: any) => (
              <div key={app.id} style={styles.recentCard}>
                <div style={styles.recentInfo}>
                  <h3 style={styles.recentTitle}>{app.company}</h3>
                  <p style={styles.recentRole}>{app.title}</p>
                  <span style={{ ...styles.statusBadge, textTransform: "uppercase" }}>{app.status}</span>
                </div>
                <Link to={`/applications/${app.id}`} style={styles.viewLink}>View</Link>
              </div>
            ))
          ) : (
            <div style={styles.emptyState}>
              <p style={styles.emptyText}>No applications yet. Start by adding your first application!</p>
              <Link to="/applications/new" style={styles.btnSecondary}>Add Application</Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon, color }: { title: string; value: number; icon: string; color: string }) {
  return (
    <div style={{ ...styles.statCard, borderLeft: `4px solid ${color}` }}>
      <div style={styles.statIcon}>{icon}</div>
      <div style={styles.statContent}>
        <h3 style={styles.statTitle}>{title}</h3>
        <p style={{ ...styles.statValue, color }}>{value}</p>
      </div>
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
    marginBottom: "48px",
    flexWrap: "wrap",
    gap: "16px",
  },
  title: {
    fontSize: "2rem",
    fontWeight: 800,
    marginBottom: "8px",
  },
  greeting: {
    color: "#888",
    fontSize: "1rem",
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
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "20px",
    marginBottom: "48px",
  },
  statCard: {
    background: "rgba(255,255,255,0.02)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "16px",
    padding: "24px",
    display: "flex",
    alignItems: "center",
    gap: "16px",
    boxShadow: "0 4px 6px -1px rgba(0,0,0,0.3)",
  },
  statIcon: {
    fontSize: "2rem",
  },
  statContent: {
    flex: 1,
  },
  statTitle: {
    fontSize: "0.85rem",
    color: "#888",
    fontWeight: 500,
    marginBottom: "4px",
  },
  statValue: {
    fontSize: "1.75rem",
    fontWeight: 700,
  },
  section: {
    marginBottom: "48px",
  },
  sectionTitle: {
    fontSize: "1.5rem",
    fontWeight: 600,
    marginBottom: "24px",
  },
  recentGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "16px",
  },
  recentCard: {
    background: "rgba(255,255,255,0.02)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "16px",
    padding: "20px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    transition: "all 0.2s ease",
  },
  recentInfo: {
    flex: 1,
  },
  recentTitle: {
    fontSize: "1.1rem",
    fontWeight: 600,
    marginBottom: "4px",
  },
  recentRole: {
    fontSize: "0.9rem",
    color: "#888",
    marginBottom: "8px",
  },
  statusBadge: {
    fontSize: "0.75rem",
    fontWeight: 600,
    padding: "4px 12px",
    borderRadius: "9999px",
    display: "inline-block",
    textTransform: "uppercase",
  },
  viewLink: {
    color: "#8b5cf6",
    fontWeight: 600,
    textDecoration: "none",
    marginLeft: "16px",
  },
  emptyState: {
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
};