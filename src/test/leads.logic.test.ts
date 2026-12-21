import { describe, expect, it } from "vitest";

import {
  buildOrderMessage,
  buildOrderWhatsAppUrl,
  computeKpis,
  createLead,
  createSeedLeads,
  formatBRL,
  getUpcomingDeliveries,
  getWeeklyPriceCents,
  INITIAL_PLAN_FORM,
  validatePlanForm,
} from "@/lib/leads.logic";

const NOW = new Date(2026, 11, 21, 10, 0, 0); // Monday

describe("plan pricing", () => {
  it("charges the weekly price of each plan in cents", () => {
    expect(getWeeklyPriceCents(5)).toBe(14990);
    expect(getWeeklyPriceCents(10)).toBe(27990);
    expect(getWeeklyPriceCents(14)).toBe(36990);
    expect(getWeeklyPriceCents(20)).toBe(49990);
    expect(formatBRL(27990)).toBe("R$ 279,90");
  });
});

describe("new lead", () => {
  const lead = createLead(
    { ...INITIAL_PLAN_FORM, name: " Ana Souza ", whatsapp: "11987654321", mealsPerWeek: 14 },
    "id-1",
    NOW,
  );

  it("is saved as 'Novo Lead' with id and date", () => {
    expect(lead.status).toBe("Novo Lead");
    expect(lead.id).toBe("id-1");
    expect(lead.createdAt).toBe(NOW.toISOString());
    expect(lead.name).toBe("Ana Souza");
    expect(lead.whatsapp).toBe("(11) 98765-4321");
  });

  it("fills the WhatsApp message with every choice", () => {
    const message = buildOrderMessage(lead);
    for (const piece of ["Ana Souza", "(11) 98765-4321", "Praticidade / Trabalho", "14 marmitas", "Misto", "Segunda", "R$ 369,90"]) {
      expect(message).toContain(piece);
    }
    const url = buildOrderWhatsAppUrl(lead);
    expect(url.startsWith("https://wa.me/5511999999999?text=")).toBe(true);
    expect(decodeURIComponent(url.split("text=")[1] ?? "")).toBe(message);
  });

  it("requires name and a valid WhatsApp", () => {
    expect(validatePlanForm(INITIAL_PLAN_FORM)).toHaveProperty("name");
    expect(validatePlanForm({ ...INITIAL_PLAN_FORM, name: "Ana Souza", whatsapp: "119" })).toHaveProperty("whatsapp");
    expect(validatePlanForm({ ...INITIAL_PLAN_FORM, name: "Ana Souza", whatsapp: "(11) 98765-4321" })).toEqual({});
  });
});

describe("admin numbers", () => {
  const seed = createSeedLeads(NOW);

  it("starts with 3 demo records", () => {
    expect(seed).toHaveLength(3);
  });

  it("counts only active clients in deliveries and revenue", () => {
    expect(computeKpis(seed)).toEqual({
      totalLeads: 3,
      activeClients: 2,
      weeklyDeliveries: 2,
      weeklyMeals: 30,
      weeklyRevenueCents: 27990 + 49990,
    });
  });

  it("lists only active clients delivering in the next 3 days, soonest first", () => {
    // Monday: Segunda is today, Sexta is 4 days away, Quarta belongs to a lead.
    expect(getUpcomingDeliveries(seed, NOW).map((d) => [d.name, d.daysUntil])).toEqual([
      ["Mariana Albuquerque", 0],
    ]);
    const thursday = new Date(2026, 11, 24, 10, 0, 0);
    expect(getUpcomingDeliveries(seed, thursday).map((d) => [d.name, d.daysUntil])).toEqual([
      ["Rafael Nogueira", 1],
    ]);
  });
});
