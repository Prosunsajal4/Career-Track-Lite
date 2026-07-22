import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useApplications } from "../contexts/ApplicationContext";

interface FormData {
  company: string;
  title: string;
  location: string;
  source: string;
  status: string;
  appliedDate: string;
  notes: string;
  link: string;
}

export default function ApplicationForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { applications, addApplication, updateApplication } = useApplications();

  const [formData, setFormData] = useState<FormData>({
    company: "",
    title: "",
    location: "",
    source: "Website",
    status: "saved",
    appliedDate: new Date().toISOString().split("T")[0],
    notes: "",
    link: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (id) {
      const app = applications?.find(a => a.id === id);
      if (app) {
        setFormData({
          company: app.company,
          title: app.title,
          location: app.location || "",
          source: app.source,
          status: app.status,
          appliedDate: app.appliedDate,
          notes: app.notes || "",
          link: app.link || "",
        });
      }
    }
  }, [id, applications]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      if (id) {
        await updateApplication(id, formData);
      } else {
        await addApplication(formData);
      }
      navigate("/applications");
    } catch (err: any) {
      setError(err.message || "Failed to save application");
    }
    setLoading(false);
  };

  const statusOptions = [
    { value: "saved", label: "Saved" },
    { value: "applied", label: "Applied" },
    { value: "interview", label: "Interview" },
    { value: "offer", label: "Offer" },
    { value: "rejected", label: "Rejected" },
  ];

  const sourceOptions = [
    { value: "Website", label: "Website" },
    { value: "LinkedIn", label: "LinkedIn" },
    { value: "Indeed", label: "Indeed" },
    { value: "Glassdoor", label: "Glassdoor" },
    { value: "Referral", label: "Referral" },
    { value: "Other", label: "Other" },
  ];

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.header}>
          <h1 style={styles.title}>{id ? "Edit Application" : "New Application"}</h1>
          <button onClick={() => navigate(-1)} style={styles.backBtn}>← Back</button>
        </div>

        {error && <div style={styles.error}>{error}</div>}

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.row}>
            <div style={styles.field}>
              <label style={styles.label}>Company *</label>
              <input
                type="text"
                placeholder="Company name"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                style={styles.input}
                required
              />
            </div>
            <div style={styles.field}>
              <label style={styles.label}>Job Title *</label>
              <input
                type="text"
                placeholder="Job title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                style={styles.input}
                required
              />
            </div>
          </div>

          <div style={styles.row}>
            <div style={styles.field}>
              <label style={styles.label}>Location</label>
              <input
                type="text"
                placeholder="City, Country or Remote"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                style={styles.input}
              />
            </div>
            <div style={styles.field}>
              <label style={styles.label}>Source</label>
              <select
                value={formData.source}
                onChange={(e) => setFormData({ ...formData, source: e.target.value })}
                style={styles.input}
              >
                {sourceOptions.map(opt => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>
          </div>

          <div style={styles.row}>
            <div style={styles.field}>
              <label style={styles.label}>Status</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                style={styles.input}
              >
                {statusOptions.map(opt => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>
            <div style={styles.field}>
              <label style={styles.label}>Applied Date</label>
              <input
                type="date"
                value={formData.appliedDate}
                onChange={(e) => setFormData({ ...formData, appliedDate: e.target.value })}
                style={styles.input}
              />
            </div>
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Job Link</label>
            <input
              type="url"
              placeholder="https://..."
              value={formData.link}
              onChange={(e) => setFormData({ ...formData, link: e.target.value })}
              style={styles.input}
            />
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Notes</label>
            <textarea
              placeholder="Add notes about this application..."
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              style={{ ...styles.input, minHeight: "120px", resize: "vertical" }}
            />
          </div>

          <div style={styles.actions}>
            <button type="button" onClick={() => navigate("/applications")} style={styles.cancelBtn}>
              Cancel
            </button>
            <button type="submit" style={styles.submitBtn} disabled={loading}>
              {loading ? "Saving..." : "Save Application"}
            </button>
          </div>
        </form>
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
    maxWidth: "600px",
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
  title: {
    fontSize: "1.5rem",
    fontWeight: 600,
  },
  backBtn: {
    background: "none",
    border: "none",
    color: "#8b5cf6",
    cursor: "pointer",
    fontWeight: 500,
    textDecoration: "none",
    padding: 0,
    fontSize: "0.95rem",
  },
  error: {
    background: "rgba(239, 68, 68, 0.1)",
    border: "1px solid rgba(239, 68, 68, 0.3)",
    color: "#f87171",
    padding: "12px",
    borderRadius: "12px",
    marginBottom: "24px",
  },
  form: {
    background: "rgba(255,255,255,0.02)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "16px",
    padding: "32px",
    display: "flex",
    flexDirection: "column",
    gap: "24px",
  },
  row: {
    display: "flex",
    gap: "16px",
    flexWrap: "wrap",
  },
  field: {
    flex: 1,
    minWidth: "200px",
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },
  label: {
    fontSize: "0.9rem",
    fontWeight: 500,
    color: "#fff",
  },
  input: {
    padding: "12px 16px",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "12px",
    color: "#fafafa",
    fontSize: "1rem",
    outline: "none",
    transition: "border-color 0.2s",
    width: "100%",
  },
  actions: {
    display: "flex",
    gap: "12px",
    justifyContent: "flex-end",
    marginTop: "16px",
  },
  cancelBtn: {
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.1)",
    color: "#888",
    padding: "10px 20px",
    borderRadius: "12px",
    cursor: "pointer",
    fontWeight: 500,
  },
  submitBtn: {
    background: "#8b5cf6",
    color: "#fff",
    border: "none",
    padding: "10px 24px",
    borderRadius: "12px",
    cursor: "pointer",
    fontWeight: 600,
    transition: "all 0.2s ease",
  },
};