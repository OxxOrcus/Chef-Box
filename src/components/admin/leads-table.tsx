import { useCallback, useMemo, useState } from "react";
import { toast } from "sonner";

import { LEAD_GRID_COLUMNS, LeadRow } from "@/components/admin/lead-row";
import { ReminderDialog } from "@/components/admin/reminder-dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useAppContext } from "@/context/app-context";
import { formatBRL, getWeeklyPriceCents, type LeadStatus } from "@/lib/leads.logic";
import { cn } from "@/lib/utils";

const HEADERS = ["Cliente", "Plano", "Valor Semanal", "Entrega", "Status", "Ações"] as const;

export function LeadsTable() {
  const { leads, updateLeadStatus, setLeadReminder, deleteLead } = useAppContext();
  const [reminderLeadId, setReminderLeadId] = useState<string | null>(null);
  const [deleteLeadId, setDeleteLeadId] = useState<string | null>(null);

  const rows = useMemo(
    () =>
      leads.map((lead) => ({
        id: lead.id,
        name: lead.name,
        whatsapp: lead.whatsapp,
        plan: `${lead.mealsPerWeek} marmitas · ${lead.protein}`,
        weeklyPrice: formatBRL(getWeeklyPriceCents(lead.mealsPerWeek)),
        deliveryDay: lead.deliveryDay,
        status: lead.status,
        reminder: lead.reminder,
      })),
    [leads],
  );

  const reminderLead = useMemo(
    () => leads.find((lead) => lead.id === reminderLeadId) ?? null,
    [leads, reminderLeadId],
  );
  const leadToDelete = useMemo(
    () => leads.find((lead) => lead.id === deleteLeadId) ?? null,
    [leads, deleteLeadId],
  );

  const handleStatusChange = useCallback(
    (id: string, status: LeadStatus) => {
      updateLeadStatus(id, status);
      toast.success(`Status atualizado para "${status}".`);
    },
    [updateLeadStatus],
  );

  const handleSaveReminder = (reminder: string) => {
    if (reminderLead === null) return;
    setLeadReminder(reminderLead.id, reminder);
    toast.success(reminder === "" ? "Lembrete removido." : "Lembrete salvo.");
    setReminderLeadId(null);
  };

  const handleConfirmDelete = () => {
    if (leadToDelete === null) return;
    deleteLead(leadToDelete.id);
    toast.success("Registro excluído.");
    setDeleteLeadId(null);
  };

  return (
    <section aria-labelledby="leads-heading">
      <h2 id="leads-heading" className="text-xl font-bold">
        Leads e Clientes
      </h2>
      <div className="mt-4 overflow-hidden rounded-xl border border-border bg-card">
        <div
          aria-hidden="true"
          className={cn(
            "hidden gap-x-4 border-b border-border px-5 py-3 text-xs font-medium tracking-wide text-muted-foreground uppercase md:grid",
            LEAD_GRID_COLUMNS,
          )}
        >
          {HEADERS.map((header) => (
            <span key={header} className={header === "Ações" ? "text-right" : undefined}>
              {header}
            </span>
          ))}
        </div>
        {rows.length === 0 ? (
          <p className="px-5 py-10 text-center text-sm text-muted-foreground">
            Nenhum registro ainda. Os pedidos enviados pelo site aparecem aqui.
          </p>
        ) : (
          <ul className="divide-y divide-border">
            {rows.map((row) => (
              <LeadRow
                key={row.id}
                {...row}
                onStatusChange={handleStatusChange}
                onRemind={setReminderLeadId}
                onDelete={setDeleteLeadId}
              />
            ))}
          </ul>
        )}
      </div>

      {reminderLead !== null && (
        <ReminderDialog
          key={reminderLead.id}
          leadName={reminderLead.name}
          initialReminder={reminderLead.reminder}
          onSave={handleSaveReminder}
          onClose={() => setReminderLeadId(null)}
        />
      )}

      <AlertDialog
        open={leadToDelete !== null}
        onOpenChange={(open) => !open && setDeleteLeadId(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Excluir registro?</AlertDialogTitle>
            <AlertDialogDescription>
              {leadToDelete?.name ?? "Este registro"} será removido do painel. Essa ação não pode
              ser desfeita.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={handleConfirmDelete}>Excluir</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </section>
  );
}
