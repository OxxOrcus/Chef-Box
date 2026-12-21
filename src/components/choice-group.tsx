import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";

import { cn } from "@/lib/utils";

export interface ChoiceOption {
  value: string;
  label: string;
  /** Secondary line; empty string when there is none. */
  hint: string;
}

interface ChoiceGroupProps {
  label: string;
  value: string;
  options: readonly ChoiceOption[];
  onValueChange: (value: string) => void;
  className: string;
}

/** Card-style single choice, keyboard accessible (radio group). */
export function ChoiceGroup({ label, value, options, onValueChange, className }: ChoiceGroupProps) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-2 text-sm font-medium text-foreground">{label}</legend>
      <RadioGroupPrimitive.Root
        aria-label={label}
        value={value}
        onValueChange={onValueChange}
        className={cn("grid gap-2", className)}
      >
        {options.map((option) => (
          <RadioGroupPrimitive.Item
            key={option.value}
            value={option.value}
            className="flex min-w-0 flex-col items-start rounded-lg border border-border bg-background px-3 py-2.5 text-left transition-colors outline-hidden hover:border-muted-foreground focus-visible:ring-3 focus-visible:ring-ring/50 data-[state=checked]:border-primary data-[state=checked]:bg-primary/10"
          >
            <span className="text-sm font-medium text-foreground">{option.label}</span>
            {option.hint !== "" && (
              <span className="mt-0.5 text-xs text-muted-foreground">{option.hint}</span>
            )}
          </RadioGroupPrimitive.Item>
        ))}
      </RadioGroupPrimitive.Root>
    </fieldset>
  );
}
