import { ClipboardList, MessageCircle, Truck } from "lucide-react";

const STEPS = [
  {
    icon: ClipboardList,
    title: "Monte seu plano",
    text: "Escolha a quantidade de marmitas, a proteína e o dia de entrega.",
  },
  {
    icon: MessageCircle,
    title: "Confirme no WhatsApp",
    text: "Seu pedido chega pronto na conversa. É só confirmar com a gente.",
  },
  {
    icon: Truck,
    title: "Receba toda semana",
    text: "Marmitas congeladas na sua porta, prontas para aquecer e comer.",
  },
] as const;

export function HowItWorks() {
  return (
    <section className="border-y border-border px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center text-2xl font-bold sm:text-3xl">Como funciona</h2>
        <ol className="mt-10 grid gap-4 md:grid-cols-3">
          {STEPS.map(({ icon: Icon, title, text }, index) => (
            <li key={title} className="rounded-xl border border-border bg-card p-6">
              <div className="flex items-center justify-between">
                <span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="font-display text-3xl font-bold text-border" aria-hidden="true">
                  0{index + 1}
                </span>
              </div>
              <h3 className="mt-5 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
