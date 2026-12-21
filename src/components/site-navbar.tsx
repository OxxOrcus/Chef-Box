import { Link } from "@tanstack/react-router";
import { LayoutDashboard } from "lucide-react";

import { BrandLogo } from "@/components/brand-logo";
import { Button } from "@/components/ui/button";
import { scrollToPlanBuilder } from "@/lib/scroll";

export function SiteNavbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
      <nav
        aria-label="Principal"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6"
      >
        <Link to="/" aria-label="ChefBox — início">
          <BrandLogo />
        </Link>
        <div className="flex items-center gap-2 sm:gap-4">
          <Link
            to="/admin"
            aria-label="Painel Admin"
            className="flex items-center gap-1.5 rounded-md p-2 text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            <LayoutDashboard className="size-4 sm:hidden" aria-hidden="true" />
            <span className="hidden sm:inline">Painel Admin</span>
          </Link>
          <Button size="sm" className="font-semibold" onClick={scrollToPlanBuilder}>
            Montar Meu Plano
          </Button>
        </div>
      </nav>
    </header>
  );
}
