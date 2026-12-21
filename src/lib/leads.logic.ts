// Business rules for ChefBox plans and leads. Pure functions only: no browser APIs here.

export const LEAD_STATUSES = ["Novo Lead", "Em Negociação", "Cliente Ativo", "Pausado"] as const;
export type LeadStatus = (typeof LEAD_STATUSES)[number];

export const MEAL_PLANS = [5, 10, 14, 20] as const;
export type MealsPerWeek = (typeof MEAL_PLANS)[number];

export const GOALS = ["Praticidade / Trabalho", "Hipertrofia", "Emagrecimento"] as const;
export type Goal = (typeof GOALS)[number];

export const PROTEINS = ["Carne bovina magra", "Frango", "Porco", "Misto"] as const;
export type Protein = (typeof PROTEINS)[number];

export const DELIVERY_DAYS = ["Segunda", "Quarta", "Sexta"] as const;
export type DeliveryDay = (typeof DELIVERY_DAYS)[number];

/** Weekly plan prices, stored as integer cents. */
export const PLAN_PRICES_CENTS: Record<MealsPerWeek, number> = {
  5: 14990,
  10: 27990,
  14: 36990,
  20: 49990,
};

const DELIVERY_WEEKDAY: Record<DeliveryDay, number> = { Segunda: 1, Quarta: 3, Sexta: 5 };

export const CHEFBOX_WHATSAPP = "5511999999999";
export const NAME_MAX_LENGTH = 50;
export const WHATSAPP_MAX_LENGTH = 15;
export const NOTES_MAX_LENGTH = 300;
export const REMINDER_MAX_LENGTH = 120;
export const UPCOMING_WINDOW_DAYS = 3;

export interface Lead {
  id: string;
  name: string;
  whatsapp: string;
  goal: Goal;
  mealsPerWeek: MealsPerWeek;
  protein: Protein;
  deliveryDay: DeliveryDay;
  notes: string;
  status: LeadStatus;
  /** Empty string when the record has no reminder. */
  reminder: string;
  createdAt: string;
}

export interface PlanFormValues {
  name: string;
  whatsapp: string;
  goal: Goal;
  mealsPerWeek: MealsPerWeek;
  protein: Protein;
  deliveryDay: DeliveryDay;
  notes: string;
}

export type PlanFormErrors = Partial<Record<"name" | "whatsapp", string>>;

export const INITIAL_PLAN_FORM: PlanFormValues = {
  name: "",
  whatsapp: "",
  goal: "Praticidade / Trabalho",
  mealsPerWeek: 10,
  protein: "Misto",
  deliveryDay: "Segunda",
  notes: "",
};

function isOneOf<T extends string | number>(list: readonly T[], value: unknown): value is T {
  return (list as readonly unknown[]).includes(value);
}

export const isLeadStatus = (value: unknown): value is LeadStatus => isOneOf(LEAD_STATUSES, value);
export const isGoal = (value: unknown): value is Goal => isOneOf(GOALS, value);
export const isProtein = (value: unknown): value is Protein => isOneOf(PROTEINS, value);
export const isDeliveryDay = (value: unknown): value is DeliveryDay =>
  isOneOf(DELIVERY_DAYS, value);
export const isMealsPerWeek = (value: unknown): value is MealsPerWeek =>
  isOneOf(MEAL_PLANS, value);

export function isLead(value: unknown): value is Lead {
  if (typeof value !== "object" || value === null) return false;
  const record = value as Record<string, unknown>;
  return (
    typeof record["id"] === "string" &&
    typeof record["name"] === "string" &&
    typeof record["whatsapp"] === "string" &&
    typeof record["notes"] === "string" &&
    typeof record["reminder"] === "string" &&
    typeof record["createdAt"] === "string" &&
    isGoal(record["goal"]) &&
    isMealsPerWeek(record["mealsPerWeek"]) &&
    isProtein(record["protein"]) &&
    isDeliveryDay(record["deliveryDay"]) &&
    isLeadStatus(record["status"])
  );
}

export function getWeeklyPriceCents(mealsPerWeek: MealsPerWeek): number {
  return PLAN_PRICES_CENTS[mealsPerWeek];
}

export function getPricePerMealCents(mealsPerWeek: MealsPerWeek): number {
  return Math.round(PLAN_PRICES_CENTS[mealsPerWeek] / mealsPerWeek);
}

const brlFormatter = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

/** Formats integer cents as "R$ 149,90" (regular spaces, safe for messages). */
export function formatBRL(cents: number): string {
  return brlFormatter.format(cents / 100).replace(/\u00a0/g, " ");
}

export function onlyDigits(value: string): string {
  return value.replace(/\D/g, "");
}

/** Masks a Brazilian phone as (11) 99999-9999 while the person types. */
export function formatPhone(value: string): string {
  const digits = onlyDigits(value).slice(0, 11);
  if (digits.length <= 2) return digits;
  const area = digits.slice(0, 2);
  const rest = digits.slice(2);
  if (rest.length <= 4) return `(${area}) ${rest}`;
  const splitAt = rest.length > 8 ? 5 : 4;
  return `(${area}) ${rest.slice(0, splitAt)}-${rest.slice(splitAt)}`;
}

export function isValidPhone(value: string): boolean {
  const length = onlyDigits(value).length;
  return length === 10 || length === 11;
}

export function validatePlanForm(values: PlanFormValues): PlanFormErrors {
  const errors: PlanFormErrors = {};
  if (values.name.trim().length < 3) errors.name = "Informe seu nome completo.";
  if (!isValidPhone(values.whatsapp)) errors.whatsapp = "Informe um WhatsApp válido com DDD.";
  return errors;
}

export function createLead(values: PlanFormValues, id: string, now: Date): Lead {
  return {
    id,
    name: values.name.trim().slice(0, NAME_MAX_LENGTH),
    whatsapp: formatPhone(values.whatsapp),
    goal: values.goal,
    mealsPerWeek: values.mealsPerWeek,
    protein: values.protein,
    deliveryDay: values.deliveryDay,
    notes: values.notes.trim().slice(0, NOTES_MAX_LENGTH),
    status: "Novo Lead",
    reminder: "",
    createdAt: now.toISOString(),
  };
}

export function buildOrderMessage(lead: Lead): string {
  const lines = [
    "Olá, ChefBox! Quero fechar meu plano semanal de marmitas.",
    "",
    `*Nome:* ${lead.name}`,
    `*WhatsApp:* ${lead.whatsapp}`,
    `*Objetivo:* ${lead.goal}`,
    `*Plano:* ${lead.mealsPerWeek} marmitas por semana`,
    `*Proteína:* ${lead.protein}`,
    `*Dia de entrega:* ${lead.deliveryDay}`,
    `*Valor semanal:* ${formatBRL(getWeeklyPriceCents(lead.mealsPerWeek))}`,
    `*Observações:* ${lead.notes === "" ? "Nenhuma" : lead.notes}`,
  ];
  return lines.join("\n");
}

export function buildOrderWhatsAppUrl(lead: Lead): string {
  return `https://wa.me/${CHEFBOX_WHATSAPP}?text=${encodeURIComponent(buildOrderMessage(lead))}`;
}

/** Link the admin uses to start a chat with the customer. */
export function buildCustomerWhatsAppUrl(whatsapp: string, name: string): string {
  const digits = onlyDigits(whatsapp);
  const withCountry = digits.length <= 11 ? `55${digits}` : digits;
  const firstName = name.trim().split(/\s+/)[0] ?? "";
  const message = `Olá, ${firstName}! Aqui é da ChefBox. Tudo bem?`;
  return `https://wa.me/${withCountry}?text=${encodeURIComponent(message)}`;
}

export interface Kpis {
  totalLeads: number;
  activeClients: number;
  weeklyDeliveries: number;
  weeklyMeals: number;
  weeklyRevenueCents: number;
}

export function computeKpis(leads: readonly Lead[]): Kpis {
  const active = leads.filter((lead) => lead.status === "Cliente Ativo");
  return {
    totalLeads: leads.length,
    activeClients: active.length,
    // One delivery per active client per week.
    weeklyDeliveries: active.length,
    weeklyMeals: active.reduce((sum, lead) => sum + lead.mealsPerWeek, 0),
    weeklyRevenueCents: active.reduce(
      (sum, lead) => sum + getWeeklyPriceCents(lead.mealsPerWeek),
      0,
    ),
  };
}

export function daysUntilDelivery(day: DeliveryDay, today: Date): number {
  return (DELIVERY_WEEKDAY[day] - today.getDay() + 7) % 7;
}

export function formatDaysUntil(days: number): string {
  if (days === 0) return "Hoje";
  if (days === 1) return "Amanhã";
  return `Em ${days} dias`;
}

export interface UpcomingDelivery {
  id: string;
  name: string;
  deliveryDay: DeliveryDay;
  daysUntil: number;
  mealsPerWeek: MealsPerWeek;
  protein: Protein;
}

/** Active clients whose delivery falls within the next `windowDays` days, soonest first. */
export function getUpcomingDeliveries(
  leads: readonly Lead[],
  today: Date,
  windowDays: number = UPCOMING_WINDOW_DAYS,
): UpcomingDelivery[] {
  return leads
    .filter((lead) => lead.status === "Cliente Ativo")
    .map((lead) => ({
      id: lead.id,
      name: lead.name,
      deliveryDay: lead.deliveryDay,
      daysUntil: daysUntilDelivery(lead.deliveryDay, today),
      mealsPerWeek: lead.mealsPerWeek,
      protein: lead.protein,
    }))
    .filter((delivery) => delivery.daysUntil <= windowDays)
    .sort((a, b) => a.daysUntil - b.daysUntil);
}

const DAY_MS = 86_400_000;

/** Three demo records shown the first time the app opens. */
export function createSeedLeads(now: Date): Lead[] {
  const daysAgo = (days: number) => new Date(now.getTime() - days * DAY_MS).toISOString();
  return [
    {
      id: "seed-mariana",
      name: "Mariana Albuquerque",
      whatsapp: "(11) 98765-4321",
      goal: "Praticidade / Trabalho",
      mealsPerWeek: 10,
      protein: "Frango",
      deliveryDay: "Segunda",
      notes: "Sem pimenta.",
      status: "Cliente Ativo",
      reminder: "",
      createdAt: daysAgo(12),
    },
    {
      id: "seed-rafael",
      name: "Rafael Nogueira",
      whatsapp: "(11) 97654-3210",
      goal: "Hipertrofia",
      mealsPerWeek: 20,
      protein: "Carne bovina magra",
      deliveryDay: "Sexta",
      notes: "",
      status: "Cliente Ativo",
      reminder: "Confirmar troca de endereço",
      createdAt: daysAgo(6),
    },
    {
      id: "seed-camila",
      name: "Camila Duarte",
      whatsapp: "(21) 99876-5432",
      goal: "Emagrecimento",
      mealsPerWeek: 14,
      protein: "Misto",
      deliveryDay: "Quarta",
      notes: "Intolerância à lactose.",
      status: "Novo Lead",
      reminder: "",
      createdAt: daysAgo(1),
    },
  ];
}
