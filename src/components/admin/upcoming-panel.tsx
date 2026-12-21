import { useMemo, useState } from "react";
import { Bell, CalendarClock, Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useAppContext } from "@/context/app-context";
import { UPCOMING_WINDOW_DAYS, formatDaysUntil, getUpcomingDeliveries } from "@/lib/leads.logic";

export function UpcomingPanel() {
  const { leads, setLeadReminder } = useAppContext();
  // Rendered only in the browser (after saved leads load), so "today" is the visitor's day.
  const [today] = useState(() => new Date());

  const deliveries = useMemo(() => getUpcomingDeliveries(leads, today), [leads, today]);
  const reminders = useMemo(() => leads.filter((lead) => lead.reminder !== ""), [leads]);

  return (
    <section aria-labelledby="upcoming-heading">
      <h2 id="upcoming-heading" className="text-xl font-bold">
        Lembretes e Próximas Entregas
      </h2>
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-border bg-card p-5">
          <h3 className="flex items-center gap-2 text-sm font-semibold">
            <CalendarClock className="size-4 text-primary" aria-hidden="true" />
            Entregas nos próximos {UPCOMING_WINDOW_DAYS} dias
          </h3>
          {deliveries.length === 0 ? (
            <p className="mt-4 text-sm text-muted-foreground">
              Nenhuma entrega de cliente ativo nos próximos dias.
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-border" data-testid="upcoming-deliveries">
              {deliveries.map((delivery) => (
                <li
                  key={delivery.id}
                  className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">{delivery.name}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      {delivery.mealsPerWeek} marmitas · {delivery.protein}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                    {formatDaysUntil(delivery.daysUntil)} · {delivery.deliveryDay}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <h3 className="flex items-center gap-2 text-sm font-semibold">
            <Bell className="size-4 text-warning" aria-hidden="true" />
            Lembretes
          </h3>
          {reminders.length === 0 ? (
            <p className="mt-4 text-sm text-muted-foreground">
              Nenhum lembrete. Use o sino na lista para anotar um.
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-border" data-testid="reminders">
              {reminders.map((lead) => (
                <li
                  key={lead.id}
                  className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium break-words">{lead.reminder}</p>
                    <p className="truncate text-xs text-muted-foreground">{lead.name}</p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="shrink-0"
                    aria-label={`Concluir lembrete de ${lead.name}`}
                    onClick={() => setLeadReminder(lead.id, "")}
                  >
                    <Check className="size-4" aria-hidden="true" />
                    Concluir
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
