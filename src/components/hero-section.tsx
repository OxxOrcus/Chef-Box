import { ArrowDown, Beef, FishOff, Snowflake } from "lucide-react";

import { Button } from "@/components/ui/button";
import { scrollToPlanBuilder } from "@/lib/scroll";

const HIGHLIGHTS = [
  { icon: Beef, label: "Rica em proteína" },
  { icon: Snowflake, label: "Congelada e pronta em minutos" },
  { icon: FishOff, label: "Zero peixe e frutos do mar" },
] as const;

export function HeroSection() {
  return (
    <section className="bg-hero-glow relative overflow-hidden px-4 pt-32 pb-20 sm:px-6 sm:pt-40 sm:pb-28">
      <div className="mx-auto max-w-4xl text-center">
        <p className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
          <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
          Assinatura semanal de marmitas
        </p>
        <h1 className="text-4xl leading-[1.05] font-extrabold text-balance sm:text-6xl">
          Suas marmitas da semana prontas{" "}
          <span className="text-brand-gradient">sem perder tempo na cozinha</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-base text-pretty text-muted-foreground sm:text-lg">
          Você escolhe quantas refeições quer e a proteína preferida. A gente cozinha, congela e
          entrega toda semana no dia que você marcar.
        </p>
        <div className="mt-9 flex justify-center">
          <Button
            size="lg"
            className="shadow-glow h-13 px-8 text-base font-semibold"
            onClick={scrollToPlanBuilder}
          >
            Montar Meu Plano
            <ArrowDown className="size-4" aria-hidden="true" />
          </Button>
        </div>
        <ul className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-muted-foreground">
          {HIGHLIGHTS.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-2">
              <Icon className="size-4 text-primary" aria-hidden="true" />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
