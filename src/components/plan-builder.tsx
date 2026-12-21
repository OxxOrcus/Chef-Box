import { useCallback, useMemo, useState } from "react";
import type { FormEvent } from "react";
import { ArrowRight } from "lucide-react";

import { ChoiceGroup, type ChoiceOption } from "@/components/choice-group";
import { OrderConfirmation } from "@/components/order-confirmation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useAppContext } from "@/context/app-context";
import {
  DELIVERY_DAYS,
  GOALS,
  INITIAL_PLAN_FORM,
  MEAL_PLANS,
  NAME_MAX_LENGTH,
  NOTES_MAX_LENGTH,
  PROTEINS,
  WHATSAPP_MAX_LENGTH,
  formatBRL,
  formatPhone,
  getPricePerMealCents,
  getWeeklyPriceCents,
  isDeliveryDay,
  isGoal,
  isMealsPerWeek,
  isProtein,
  validatePlanForm,
  type Lead,
  type PlanFormErrors,
  type PlanFormValues,
} from "@/lib/leads.logic";
import { PLAN_SECTION_ID, scrollToPlanBuilder } from "@/lib/scroll";

const toOptions = (values: readonly string[]): ChoiceOption[] =>
  values.map((value) => ({ value, label: value, hint: "" }));

const GOAL_OPTIONS = toOptions(GOALS);
const PROTEIN_OPTIONS = toOptions(PROTEINS);
const DAY_OPTIONS = toOptions(DELIVERY_DAYS);
const MEAL_OPTIONS: ChoiceOption[] = MEAL_PLANS.map((meals) => ({
  value: String(meals),
  label: `${meals} marmitas`,
  hint: `${formatBRL(getWeeklyPriceCents(meals))} por semana`,
}));

const FORM_ID = "plan-form";

export function PlanBuilder() {
  const { addLead } = useAppContext();
  const [values, setValues] = useState<PlanFormValues>(INITIAL_PLAN_FORM);
  const [errors, setErrors] = useState<PlanFormErrors>({});
  const [confirmedLead, setConfirmedLead] = useState<Lead | null>(null);

  const pricing = useMemo(
    () => ({
      weekly: formatBRL(getWeeklyPriceCents(values.mealsPerWeek)),
      perMeal: formatBRL(getPricePerMealCents(values.mealsPerWeek)),
    }),
    [values.mealsPerWeek],
  );

  const patch = useCallback((changes: Partial<PlanFormValues>) => {
    setValues((current) => ({ ...current, ...changes }));
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validatePlanForm(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setConfirmedLead(addLead(values));
    setValues(INITIAL_PLAN_FORM);
    scrollToPlanBuilder();
  };

  return (
    <section id={PLAN_SECTION_ID} className="scroll-mt-16 px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">Monte Seu Plano</h2>
          <p className="mt-3 text-muted-foreground">
            Leva menos de um minuto. O valor aparece na hora, sem surpresas.
          </p>
        </div>

        <div className="mt-10">
          {confirmedLead !== null ? (
            <OrderConfirmation lead={confirmedLead} onReset={() => setConfirmedLead(null)} />
          ) : (
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
              <form
                id={FORM_ID}
                noValidate
                onSubmit={handleSubmit}
                className="space-y-7 rounded-2xl border border-border bg-card p-5 sm:p-8"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="plan-name">Nome completo</Label>
                    <Input
                      id="plan-name"
                      autoComplete="name"
                      maxLength={NAME_MAX_LENGTH}
                      placeholder="Como podemos te chamar?"
                      value={values.name}
                      aria-invalid={errors.name !== undefined}
                      aria-describedby={errors.name !== undefined ? "plan-name-error" : undefined}
                      onChange={(event) => patch({ name: event.target.value })}
                    />
                    {errors.name !== undefined && (
                      <p id="plan-name-error" className="text-xs text-destructive">
                        {errors.name}
                      </p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="plan-whatsapp">WhatsApp</Label>
                    <Input
                      id="plan-whatsapp"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel-national"
                      maxLength={WHATSAPP_MAX_LENGTH}
                      placeholder="(11) 99999-9999"
                      value={values.whatsapp}
                      aria-invalid={errors.whatsapp !== undefined}
                      aria-describedby={
                        errors.whatsapp !== undefined ? "plan-whatsapp-error" : undefined
                      }
                      onChange={(event) => patch({ whatsapp: formatPhone(event.target.value) })}
                    />
                    {errors.whatsapp !== undefined && (
                      <p id="plan-whatsapp-error" className="text-xs text-destructive">
                        {errors.whatsapp}
                      </p>
                    )}
                  </div>
                </div>

                <ChoiceGroup
                  label="Objetivo"
                  value={values.goal}
                  options={GOAL_OPTIONS}
                  onValueChange={(value) => isGoal(value) && patch({ goal: value })}
                  className="sm:grid-cols-3"
                />
                <ChoiceGroup
                  label="Marmitas por semana"
                  value={String(values.mealsPerWeek)}
                  options={MEAL_OPTIONS}
                  onValueChange={(value) => {
                    const meals = Number(value);
                    if (isMealsPerWeek(meals)) patch({ mealsPerWeek: meals });
                  }}
                  className="grid-cols-2 sm:grid-cols-4"
                />
                <ChoiceGroup
                  label="Proteína preferida"
                  value={values.protein}
                  options={PROTEIN_OPTIONS}
                  onValueChange={(value) => isProtein(value) && patch({ protein: value })}
                  className="grid-cols-2 sm:grid-cols-4"
                />
                <ChoiceGroup
                  label="Dia preferido para entrega"
                  value={values.deliveryDay}
                  options={DAY_OPTIONS}
                  onValueChange={(value) => isDeliveryDay(value) && patch({ deliveryDay: value })}
                  className="grid-cols-3"
                />

                <div className="space-y-2">
                  <Label htmlFor="plan-notes">
                    Observações <span className="text-muted-foreground">(opcional)</span>
                  </Label>
                  <Textarea
                    id="plan-notes"
                    rows={3}
                    maxLength={NOTES_MAX_LENGTH}
                    placeholder="Alergias, restrições ou algo que a gente precise saber."
                    value={values.notes}
                    onChange={(event) => patch({ notes: event.target.value })}
                  />
                </div>
              </form>

              <aside className="rounded-2xl border border-border bg-card p-5 sm:p-8 lg:sticky lg:top-24">
                <p className="text-sm text-muted-foreground">Seu plano semanal</p>
                <p
                  className="mt-2 font-display text-4xl font-extrabold text-foreground"
                  aria-live="polite"
                  data-testid="weekly-price"
                >
                  {pricing.weekly}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {pricing.perMeal} por marmita
                </p>
                <ul className="mt-6 space-y-2 border-t border-border pt-6 text-sm">
                  <li className="flex justify-between gap-3">
                    <span className="text-muted-foreground">Marmitas</span>
                    <span className="font-medium">{values.mealsPerWeek} por semana</span>
                  </li>
                  <li className="flex justify-between gap-3">
                    <span className="text-muted-foreground">Proteína</span>
                    <span className="font-medium">{values.protein}</span>
                  </li>
                  <li className="flex justify-between gap-3">
                    <span className="text-muted-foreground">Entrega</span>
                    <span className="font-medium">{values.deliveryDay}</span>
                  </li>
                </ul>
                <Button
                  type="submit"
                  form={FORM_ID}
                  size="lg"
                  className="mt-6 h-12 w-full text-base font-semibold"
                >
                  Enviar meu plano
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Button>
                <p className="mt-3 text-center text-xs text-muted-foreground">
                  Você confirma tudo pelo WhatsApp antes de pagar.
                </p>
              </aside>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
