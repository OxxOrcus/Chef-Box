import { useState } from "react";
import type { FormEvent } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { REMINDER_MAX_LENGTH } from "@/lib/leads.logic";

interface ReminderDialogProps {
  leadName: string;
  initialReminder: string;
  onSave: (reminder: string) => void;
  onClose: () => void;
}

/** Mount it only while open; remount per lead so the field starts fresh. */
export function ReminderDialog({ leadName, initialReminder, onSave, onClose }: ReminderDialogProps) {
  const [text, setText] = useState(initialReminder);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSave(text.trim());
  };

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent>
        <form onSubmit={handleSubmit} className="space-y-5">
          <DialogHeader>
            <DialogTitle>Lembrete rápido</DialogTitle>
            <DialogDescription>Anote o que fazer com {leadName}.</DialogDescription>
          </DialogHeader>
          <div className="space-y-2">
            <Label htmlFor="reminder-text">Lembrete</Label>
            <Input
              id="reminder-text"
              autoFocus
              maxLength={REMINDER_MAX_LENGTH}
              placeholder="Ex.: Ligar na terça para confirmar o plano"
              value={text}
              onChange={(event) => setText(event.target.value)}
            />
          </div>
          <DialogFooter>
            {initialReminder !== "" && (
              <Button type="button" variant="ghost" onClick={() => onSave("")}>
                Remover lembrete
              </Button>
            )}
            <Button type="submit" disabled={text.trim() === ""}>
              Salvar lembrete
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
