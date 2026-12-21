import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";

import { LEADS_STORAGE_KEY, generateLeadId, loadLeads, saveLeads } from "@/lib/leads-storage";
import { createLead, type Lead, type LeadStatus, type PlanFormValues } from "@/lib/leads.logic";

interface AppContextValue {
  leads: Lead[];
  /** False until the saved leads were read from the browser. */
  isHydrated: boolean;
  addLead: (values: PlanFormValues) => Lead;
  updateLeadStatus: (id: string, status: LeadStatus) => void;
  setLeadReminder: (id: string, reminder: string) => void;
  deleteLead: (id: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setLeads(loadLeads());
    setIsHydrated(true);

    // Keep several open tabs (site + admin) in sync.
    const handleStorage = (event: StorageEvent) => {
      if (event.key !== LEADS_STORAGE_KEY) return;
      const next = loadLeads();
      setLeads((current) => (JSON.stringify(current) === JSON.stringify(next) ? current : next));
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  useEffect(() => {
    if (isHydrated) saveLeads(leads);
  }, [leads, isHydrated]);

  const addLead = useCallback((values: PlanFormValues) => {
    const lead = createLead(values, generateLeadId(), new Date());
    setLeads((current) => [lead, ...current]);
    return lead;
  }, []);

  const updateLeadStatus = useCallback((id: string, status: LeadStatus) => {
    setLeads((current) => current.map((lead) => (lead.id === id ? { ...lead, status } : lead)));
  }, []);

  const setLeadReminder = useCallback((id: string, reminder: string) => {
    setLeads((current) => current.map((lead) => (lead.id === id ? { ...lead, reminder } : lead)));
  }, []);

  const deleteLead = useCallback((id: string) => {
    setLeads((current) => current.filter((lead) => lead.id !== id));
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({ leads, isHydrated, addLead, updateLeadStatus, setLeadReminder, deleteLead }),
    [leads, isHydrated, addLead, updateLeadStatus, setLeadReminder, deleteLead],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext(): AppContextValue {
  const context = useContext(AppContext);
  if (context === null) throw new Error("useAppContext must be used inside AppProvider");
  return context;
}
