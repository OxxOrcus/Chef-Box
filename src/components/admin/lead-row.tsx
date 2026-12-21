import { memo } from "react";
import { Bell, BellPlus, MessageCircle, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  LEAD_STATUSES,
  buildCustomerWhatsAppUrl,
  isLeadStatus,
  type LeadStatus,
} from "@/lib/leads.logic";
import { cn } from "@/lib/utils";

export const LEAD_GRID_COLUMNS =
  "md:grid-cols-[minmax(0,1.5fr)_minmax(0,1.2fr)_6.5rem_5.5rem_11rem_7.5rem]";

const STATUS_DOT: Record<LeadStatus, string> = {
  "Novo Lead": "bg-brand-cyan",
  "Em Negociação": "bg-warning",
  "Cliente Ativo": "bg-primary",
  Pausado: "bg-muted-foreground",
};

interface LeadRowProps {
  id: string;
  name: string;
  whatsapp: string;
  plan: string;
  weeklyPrice: string;
  deliveryDay: string;
  status: LeadStatus;
  reminder: string;
  onStatusChange: (id: string, status: LeadStatus) => void;
  onRemind: (id: string) => void;
  onDelete: (id: string) => void;
}

const cellLabel = "text-xs text-muted-foreground md:hidden";

function LeadRowComponent({
  id,
  name,
  whatsapp,
  plan,
  weeklyPrice,
  deliveryDay,
  status,
  reminder,
  onStatusChange,
  onRemind,
  onDelete,
}: LeadRowProps) {
  const hasReminder = reminder !== "";

  return (
    <li
      data-testid="lead-row"
      className={cn(
        "grid grid-cols-2 items-center gap-x-4 gap-y-3 px-4 py-4 md:gap-x-4 md:px-5",
        LEAD_GRID_COLUMNS,
      )}
    >
      <div className="col-span-2 min-w-0 md:col-span-1">
        <p className="truncate font-medium text-foreground">{name}</p>
        <p className="truncate text-xs text-muted-foreground">{whatsapp}</p>
        {hasReminder && (
          <p className="mt-1 flex items-center gap-1 text-xs text-warning">
            <Bell className="size-3 shrink-0" aria-hidden="true" />
            <span className="truncate">{reminder}</span>
          </p>
        )}
      </div>
      <div className="col-span-2 min-w-0 md:col-span-1">
        <p className={cellLabel}>Plano</p>
        <p className="text-sm">{plan}</p>
      </div>
      <div className="min-w-0">
        <p className={cellLabel}>Valor semanal</p>
        <p className="text-sm font-medium">{weeklyPrice}</p>
      </div>
      <div className="min-w-0">
        <p className={cellLabel}>Entrega</p>
        <p className="text-sm">{deliveryDay}</p>
      </div>
      <div className="col-span-2 min-w-0 md:col-span-1">
        <Select
          value={status}
          onValueChange={(value) => {
            if (isLeadStatus(value)) onStatusChange(id, value);
          }}
        >
          <SelectTrigger aria-label={`Status de ${name}`} className="h-9 w-full">
            <span className="flex min-w-0 items-center gap-2">
              <span className={cn("size-2 shrink-0 rounded-full", STATUS_DOT[status])} />
              <SelectValue />
            </span>
          </SelectTrigger>
          <SelectContent>
            {LEAD_STATUSES.map((option) => (
              <SelectItem key={option} value={option}>
                {option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="col-span-2 flex items-center gap-1 md:col-span-1 md:justify-end">
        <Button asChild variant="ghost" size="icon" className="text-primary hover:text-primary">
          <a
            href={buildCustomerWhatsAppUrl(whatsapp, name)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Abrir WhatsApp de ${name}`}
          >
            <MessageCircle className="size-4" aria-hidden="true" />
          </a>
        </Button>
        <Button
          variant="ghost"
          size="icon"
          aria-label={hasReminder ? `Editar lembrete de ${name}` : `Adicionar lembrete para ${name}`}
          onClick={() => onRemind(id)}
        >
          <BellPlus className="size-4" aria-hidden="true" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="text-muted-foreground hover:text-destructive"
          aria-label={`Excluir ${name}`}
          onClick={() => onDelete(id)}
        >
          <Trash2 className="size-4" aria-hidden="true" />
        </Button>
      </div>
    </li>
  );
}

export const LeadRow = memo(LeadRowComponent);
