import { createContext, useContext, useState, useEffect } from "react";
import type { ReactNode } from "react";
import api from "../services/api";

interface Application {
  id: string;
  company: string;
  title: string;
  location?: string;
  source: string;
  status: string;
  appliedDate: string;
  link?: string;
  notes?: string;
  createdAt: string;
}

interface ApplicationContextType {
  applications: Application[] | null;
  loading: boolean;
  addApplication: (data: Partial<Application>) => Promise<void>;
  updateApplication: (id: string, data: Partial<Application>) => Promise<void>;
  deleteApplication: (id: string) => Promise<void>;
  analyzeApplication: (id: string) => Promise<any>;
}

const ApplicationContext = createContext<ApplicationContextType | null>(null);

export function ApplicationProvider({ children }: { children: ReactNode }) {
  const [applications, setApplications] = useState<Application[] | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/applications")
      .then((res) => setApplications(res.data.applications))
      .catch(() => setApplications([]))
      .finally(() => setLoading(false));
  }, []);

  const addApplication = async (data: Partial<Application>) => {
    const res = await api.post("/applications", data);
    setApplications(prev => prev ? [...prev, res.data] : [res.data]);
  };

  const updateApplication = async (id: string, data: Partial<Application>) => {
    const res = await api.patch(`/applications/${id}`, data);
    setApplications(prev => prev ? prev.map(app => app.id === id ? res.data : app) : [res.data]);
  };

  const deleteApplication = async (id: string) => {
    await api.delete(`/applications/${id}`);
    setApplications(prev => prev ? prev.filter(app => app.id !== id) : []);
  };

  const analyzeApplication = async (id: string) => {
    const app = applications?.find(a => a.id === id);
    if (!app) throw new Error("Application not found");
    const res = await api.post("/ai/analyze", { application: app });
    return res.data;
  };

  return (
    <ApplicationContext.Provider value={{ applications, loading, addApplication, updateApplication, deleteApplication, analyzeApplication }}>
      {children}
    </ApplicationContext.Provider>
  );
}

export function useApplications() {
  const ctx = useContext(ApplicationContext);
  if (!ctx) throw new Error("useApplications must be used within ApplicationProvider");
  return ctx;
}