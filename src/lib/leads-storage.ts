// Persistence layer for leads. Browser-only: call from effects or event handlers.
import { createSeedLeads, isLead, type Lead } from "./leads.logic";

export const LEADS_STORAGE_KEY = "chefbox:leads:v1";

function parseLeads(raw: string | null): Lead[] | null {
  if (raw === null) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(isLead) : null;
  } catch {
    return null;
  }
}

/** Reads saved leads, seeding the demo records on the very first visit. */
export function loadLeads(): Lead[] {
  try {
    const stored = parseLeads(window.localStorage.getItem(LEADS_STORAGE_KEY));
    if (stored !== null) return stored;
  } catch {
    // Storage unavailable (private mode): fall through to the in-memory seed.
  }
  const seed = createSeedLeads(new Date());
  saveLeads(seed);
  return seed;
}

export function saveLeads(leads: readonly Lead[]): void {
  try {
    window.localStorage.setItem(LEADS_STORAGE_KEY, JSON.stringify(leads));
  } catch {
    // Quota exceeded or storage blocked: keep working in memory.
  }
}

export function generateLeadId(): string {
  return crypto.randomUUID();
}
