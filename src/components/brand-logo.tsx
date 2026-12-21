import { Package } from "lucide-react";

export function BrandLogo() {
  return (
    <span className="flex items-center gap-2">
      <span className="bg-brand-gradient flex size-8 shrink-0 items-center justify-center rounded-lg text-primary-foreground">
        <Package className="size-4.5" strokeWidth={2.5} aria-hidden="true" />
      </span>
      <span className="font-display text-lg font-bold tracking-tight text-foreground">ChefBox</span>
    </span>
  );
}
