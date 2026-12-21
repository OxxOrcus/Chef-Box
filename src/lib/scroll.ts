export const PLAN_SECTION_ID = "monte-seu-plano";

export function scrollToPlanBuilder(): void {
  document.getElementById(PLAN_SECTION_ID)?.scrollIntoView({ behavior: "smooth", block: "start" });
}
