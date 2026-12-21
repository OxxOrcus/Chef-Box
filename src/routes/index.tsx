import { createFileRoute } from "@tanstack/react-router";

import { HeroSection } from "@/components/hero-section";
import { HowItWorks } from "@/components/how-it-works";
import { PlanBuilder } from "@/components/plan-builder";
import { SiteNavbar } from "@/components/site-navbar";

const TITLE = "ChefBox — Marmitas congeladas por assinatura semanal";
const DESCRIPTION =
  "Monte seu plano de 5 a 20 marmitas por semana, escolha a proteína e o dia de entrega. Sem peixe, com muita proteína e zero trabalho na cozinha.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <SiteNavbar />
      <main>
        <HeroSection />
        <HowItWorks />
        <PlanBuilder />
      </main>
      <footer className="border-t border-border px-4 py-8 text-center text-xs text-muted-foreground">
        ChefBox · Marmitas personalizadas e congeladas, toda semana.
      </footer>
    </div>
  );
}
