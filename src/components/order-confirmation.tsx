import { CircleCheck, MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  buildOrderWhatsAppUrl,
  formatBRL,
  getWeeklyPriceCents,
  type Lead,
} from "@/lib/leads.logic";

interface OrderConfirmationProps {
  lead: Lead;
  onReset: () => void;
}

export function OrderConfirmation({ lead, onReset }: OrderConfirmationProps) {
  const rows = [
    ["Nome", lead.name],
    ["WhatsApp", lead.whatsapp],
    ["Objetivo", lead.goal],
    ["Plano", `${lead.mealsPerWeek} marmitas por semana`],
    ["Proteína", lead.protein],
    ["Entrega", lead.deliveryDay],
    ["Observações", lead.notes === "" ? "Nenhuma" : lead.notes],
  ] as const;

  return (
    <div
      role="status"
      className="mx-auto max-w-2xl rounded-2xl border border-primary/40 bg-card p-6 sm:p-10"
    >
      <div className="flex flex-col items-center text-center">
        <span className="flex size-14 items-center justify-center rounded-full bg-primary/15 text-primary">
          <CircleCheck className="size-7" aria-hidden="true" />
        </span>
        <h3 className="mt-5 text-2xl font-bold">Plano montado!</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Falta só um passo: confirme seu pedido com a gente pelo WhatsApp.
        </p>
      </div>

      <dl className="mt-8 divide-y divide-border rounded-xl border border-border bg-background">
        {rows.map(([term, detail]) => (
          <div key={term} className="grid grid-cols-[7rem_minmax(0,1fr)] gap-3 px-4 py-3 text-sm">
            <dt className="text-muted-foreground">{term}</dt>
            <dd className="font-medium break-words text-foreground">{detail}</dd>
          </div>
        ))}
        <div className="grid grid-cols-[7rem_minmax(0,1fr)] items-center gap-3 px-4 py-4">
          <dt className="text-sm text-muted-foreground">Valor semanal</dt>
          <dd className="font-display text-2xl font-bold text-primary">
            {formatBRL(getWeeklyPriceCents(lead.mealsPerWeek))}
          </dd>
        </div>
      </dl>

      <Button asChild size="lg" className="shadow-glow mt-8 h-14 w-full text-base font-semibold">
        <a href={buildOrderWhatsAppUrl(lead)} target="_blank" rel="noopener noreferrer">
          <MessageCircle className="size-5" aria-hidden="true" />
          Fechar Pedido no WhatsApp
        </a>
      </Button>
      <Button variant="ghost" className="mt-3 w-full text-muted-foreground" onClick={onReset}>
        Montar outro plano
      </Button>
    </div>
  );
}
