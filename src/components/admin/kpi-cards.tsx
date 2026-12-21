import { Truck, UserCheck, Users, Wallet } from "lucide-react";

import { formatBRL, type Kpis } from "@/lib/leads.logic";

export function KpiCards({ kpis }: { kpis: Kpis }) {
  const cards = [
    { icon: Users, label: "Total de Leads", value: String(kpis.totalLeads), hint: "Todos os registros" },
    {
      icon: UserCheck,
      label: "Clientes Ativos",
      value: String(kpis.activeClients),
      hint: "Com assinatura em andamento",
    },
    {
      icon: Truck,
      label: "Entregas da Semana",
      value: String(kpis.weeklyDeliveries),
      hint: `${kpis.weeklyMeals} marmitas no total`,
    },
    {
      icon: Wallet,
      label: "Receita Semanal Estimada",
      value: formatBRL(kpis.weeklyRevenueCents),
      hint: "Somente clientes ativos",
    },
  ] as const;

  return (
    <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {cards.map(({ icon: Icon, label, value, hint }) => (
        <li key={label} className="min-w-0 rounded-xl border border-border bg-card p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <p className="min-w-0 text-xs font-medium text-muted-foreground sm:text-sm">{label}</p>
            <Icon className="size-4 shrink-0 text-primary" aria-hidden="true" />
          </div>
          <p className="mt-3 font-display text-2xl font-bold sm:text-3xl">{value}</p>
          <p className="mt-1 text-xs text-muted-foreground">{hint}</p>
        </li>
      ))}
    </ul>
  );
}
