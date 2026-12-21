import { useMemo } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { KpiCards } from "@/components/admin/kpi-cards";
import { LeadsTable } from "@/components/admin/leads-table";
import { UpcomingPanel } from "@/components/admin/upcoming-panel";
import { BrandLogo } from "@/components/brand-logo";
import { Skeleton } from "@/components/ui/skeleton";
import { useAppContext } from "@/context/app-context";
import { computeKpis } from "@/lib/leads.logic";

const TITLE = "Painel Admin — ChefBox";
const DESCRIPTION = "Acompanhe leads, clientes ativos, entregas da semana e receita do ChefBox.";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AdminPage,
});

function AdminPage() {
  const { leads, isHydrated } = useAppContext();
  const kpis = useMemo(() => computeKpis(leads), [leads]);

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <BrandLogo />
          <Link
            to="/"
            className="flex items-center gap-1.5 rounded-md px-2 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Voltar para o site
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-10 px-4 py-8 sm:px-6 sm:py-10">
        <div>
          <h1 className="text-3xl font-bold">Painel Admin</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Seus leads, clientes e entregas da semana em um só lugar.
          </p>
        </div>

        {isHydrated ? (
          <>
            <KpiCards kpis={kpis} />
            <LeadsTable />
            <UpcomingPanel />
          </>
        ) : (
          <div className="space-y-4" aria-busy="true" aria-label="Carregando painel">
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              <Skeleton className="h-28" />
              <Skeleton className="h-28" />
              <Skeleton className="h-28" />
              <Skeleton className="h-28" />
            </div>
            <Skeleton className="h-64" />
          </div>
        )}
      </main>
    </div>
  );
}
