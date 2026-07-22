import { useState, useEffect } from "react";
import type { FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

const SOURCES = ["LinkedIn", "Bdjobs", "Indeed", "Wellfound", "Facebook", "Referral", "Other"];
const STATUSES = ["Saved", "Applied", "Assessment", "Interview", "Rejected", "Offer"];

export default function ApplicationForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    companyName: "",
    jobTitle: "",
    jobUrl: "",
    source: "Other",
    status: "Saved",
    applicationDate: new Date().toISOString().split("T")[0],
    notes: "",
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [loading, setLoading] = useState(isEdit);

  useEffect(() => {
    if (isEdit) {
      api.get(`/applications/${id}`)
        .then((res) => {
          const app = res.data;
          setForm({
            companyName: app.companyName,
            jobTitle: app.jobTitle,
            jobUrl: app.jobUrl || "",
            source: app.source,
            status: app.status,
            applicationDate: app.applicationDate.split("T")[0],
            notes: app.notes || "",
          });
        })
        .catch(() => setError("Application not found"))
        .finally(() => setLoading(false));
    }
  }, [id, isEdit]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");

    if (!form.companyName || !form.jobTitle || !form.applicationDate) {
      setError("Company name, job title and date are required");
      return;
    }

    setSubmitting(true);
    try {
      if (isEdit) {
        await api.patch(`/applications/${id}`, form);
      } else {
        await api.post("/applications", form);
      }
      navigate("/applications");
    } catch (err: any) {
      setError(err.response?.data?.error || "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div style={styles.loading}>Loading...</div>;

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>{isEdit ? "Edit Application" : "Add Application"}</h2>
        {error && <div style={styles.error}>{error}</div>}
        <form onSubmit={handleSubmit}>
          <div style={styles.row}>
            <div style={styles.field}>
              <label>Company Name *</label>
              <input name="companyName" value={form.companyName} onChange={handleChange} style={styles.input} />
            </div>
            <div style={styles.field}>
              <label>Job Title *</label>
              <input name="jobTitle" value={form.jobTitle} onChange={handleChange} style={styles.input} />
            </div>
          </div>
          <div style={styles.field}>
            <label>Job URL</label>
            <input name="jobUrl" value={form.jobUrl} onChange={handleChange} style={styles.input} placeholder="https://..." />
          </div>
          <div style={styles.row}>
            <div style={styles.field}>
              <label>Source</label>
              <select name="source" value={form.source} onChange={handleChange} style={styles.input}>
                {SOURCES.map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div style={styles.field}>
              <label>Status</label>
              <select name="status" value={form.status} onChange={handleChange} style={styles.input}>
                {STATUSES.map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
          </div>
          <div style={styles.field}>
            <label>Application Date *</label>
            <input type="date" name="applicationDate" value={form.applicationDate} onChange={handleChange} style={styles.input} />
          </div>
          <div style={styles.field}>
            <label>Notes</label>
            <textarea name="notes" value={form.notes} onChange={handleChange} style={{ ...styles.input, minHeight: "80px" }} />
          </div>
          <div style={styles.actions}>
            <button type="button" onClick={() => navigate(-1)} style={styles.cancelBtn}>Cancel</button>
            <button type="submit" style={styles.submitBtn} disabled={submitting}>
              {submitting ? "Saving..." : isEdit ? "Update" : "Add Application"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "calc(100vh - 52px)",
    display: "flex",
    justifyContent: "center",
    padding: "40px 20px",
    background: "#f5f6fa",
  },
  card: {
    background: "#fff",
    padding: "32px",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    width: "100%",
    maxWidth: "600px",
  },
  title: {
    marginBottom: "20px",
  },
  row: {
    display: "flex",
    gap: "16px",
  },
  field: {
    marginBottom: "16px",
    flex: 1,
  },
  input: {
    width: "100%",
    padding: "10px 12px",
    border: "1px solid #ddd",
    borderRadius: "4px",
    fontSize: "0.95rem",
    marginTop: "4px",
    boxSizing: "border-box",
  },
  actions: {
    display: "flex",
    gap: "10px",
    justifyContent: "flex-end",
    marginTop: "8px",
  },
  cancelBtn: {
    padding: "10px 20px",
    border: "1px solid #ddd",
    borderRadius: "4px",
    background: "#fff",
    cursor: "pointer",
  },
  submitBtn: {
    padding: "10px 24px",
    background: "#3498db",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "1rem",
  },
  error: {
    background: "#fdedec",
    color: "#e74c3c",
    padding: "10px 12px",
    borderRadius: "4px",
    marginBottom: "16px",
    fontSize: "0.9rem",
  },
  loading: {
    textAlign: "center",
    padding: "60px",
    color: "#999",
  },
};
