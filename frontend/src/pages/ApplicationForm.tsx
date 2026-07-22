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
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { applications, addApplication, updateApplication } = useApplications();

  const [formData, setFormData] = useState<FormData>({
    company: "", title: "", location: "", source: "Website",
    status: "saved", appliedDate: new Date().toISOString().split("T")[0],
    notes: "", link: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (id) {
      const app = applications?.find(a => a.id === id);
      if (app) {
        setFormData({
          company: app.company, title: app.title,
          location: app.location || "", source: app.source,
          status: app.status, appliedDate: app.appliedDate,
          notes: app.notes || "", link: app.link || "",
        });
      }
    }
  }, [id, applications]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      if (id) { await updateApplication(id, formData); }
      else { await addApplication(formData); }
      navigate("/applications");
    } catch (err: any) {
      setError(err.message || "Failed to save");
    }
    setLoading(false);
  };

  return (
    <div style={s.page}>
      <div style={s.container}>
        <button onClick={() => navigate(-1)} style={s.back}>← Back</button>
        <h1 style={s.title}>{id ? "Edit" : "New"} Application</h1>

        {error && <div style={s.error}>{error}</div>}

        <form onSubmit={handleSubmit} style={s.form}>
          <div style={s.row}>
            <div style={s.field}>
              <label style={s.label}>Company *</label>
              <input
                type="text" placeholder="Company name"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                style={s.input} required
              />
            </div>
            <div style={s.field}>
              <label style={s.label}>Title *</label>
              <input
                type="text" placeholder="Job title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                style={s.input} required
              />
            </div>
          </div>

          <div style={s.row}>
            <div style={s.field}>
              <label style={s.label}>Location</label>
              <input
                type="text" placeholder="City or Remote"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                style={s.input}
              />
            </div>
            <div style={s.field}>
              <label style={s.label}>Status</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                style={s.input}
              >
                <option value="saved">Saved</option>
                <option value="applied">Applied</option>
                <option value="interview">Interview</option>
                <option value="offer">Offer</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
          </div>

          <div style={s.row}>
            <div style={s.field}>
              <label style={s.label}>Source</label>
              <select
                value={formData.source}
                onChange={(e) => setFormData({ ...formData, source: e.target.value })}
                style={s.input}
              >
                <option value="Website">Website</option>
                <option value="LinkedIn">LinkedIn</option>
                <option value="Indeed">Indeed</option>
                <option value="Referral">Referral</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div style={s.field}>
              <label style={s.label}>Date</label>
              <input
                type="date"
                value={formData.appliedDate}
                onChange={(e) => setFormData({ ...formData, appliedDate: e.target.value })}
                style={s.input}
              />
            </div>
          </div>

          <div style={s.field}>
            <label style={s.label}>Link</label>
            <input
              type="url" placeholder="https://..."
              value={formData.link}
              onChange={(e) => setFormData({ ...formData, link: e.target.value })}
              style={s.input}
            />
          </div>

          <div style={s.field}>
            <label style={s.label}>Notes</label>
            <textarea
              placeholder="Optional notes..."
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              style={{ ...s.input, minHeight: "80px", resize: "vertical" }}
            />
          </div>

          <div style={s.actions}>
            <button type="button" onClick={() => navigate("/applications")} style={s.cancelBtn}>Cancel</button>
            <button type="submit" style={s.submitBtn} disabled={loading}>
              {loading ? "Saving..." : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const s: Record<string, React.CSSProperties> = {
  page: { padding: "24px", maxWidth: "480px", margin: "0 auto" },
  container: {},
  back: { background: "none", border: "none", color: "#999", fontSize: "0.8125rem", cursor: "pointer", padding: 0, marginBottom: "16px", display: "block" },
  title: { fontSize: "1.25rem", fontWeight: 600, marginBottom: "24px" },
  form: { display: "flex", flexDirection: "column", gap: "16px" },
  row: { display: "flex", gap: "12px" },
  field: { flex: 1, display: "flex", flexDirection: "column", gap: "4px" },
  label: { fontSize: "0.8125rem", fontWeight: 500 },
  input: {
    padding: "8px 12px", background: "#fafafa", border: "1px solid #e5e5e5",
    borderRadius: "6px", fontSize: "0.8125rem", color: "#111", outline: "none",
  },
  actions: { display: "flex", gap: "8px", justifyContent: "flex-end", marginTop: "8px" },
  cancelBtn: {
    background: "none", border: "1px solid #e5e5e5", padding: "8px 16px",
    borderRadius: "6px", fontSize: "0.8125rem", cursor: "pointer",
  },
  submitBtn: {
    background: "#111", color: "#fff", border: "none", padding: "8px 16px",
    borderRadius: "6px", fontSize: "0.8125rem", fontWeight: 500, cursor: "pointer",
  },
  error: {
    background: "#fef2f2", color: "#dc2626", padding: "10px 12px",
    borderRadius: "6px", fontSize: "0.8125rem", marginBottom: "16px",
  },
};