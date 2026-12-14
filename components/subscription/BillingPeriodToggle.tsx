import { useId } from "react";
import type { BillingPeriod } from "@/lib/subscription";

// Monthly or yearly prices (13.6): a compact two part switch, the chosen
// part white on a grey track. Yearly carries a small "2 months free" tag
// (SUB3).
//
// Two radio buttons underneath, styled as the switch: arrow keys move
// between them, and screen readers hear "Billing period, Monthly, 1 of 2".
//
// Server Component: no state. The page keeps the chosen period.

type BillingPeriodToggleProps = {
  value: BillingPeriod;
  onChange: (period: BillingPeriod) => void;
  /** For layout only (outer spacing). */
  className?: string;
  /** Whether Yearly shows the "2 months free" tag. Defaults to true. The
      admin plan form (Phase 15, 15.23) turns it off, as the administrator
      sets each price there. */
  showYearlyOffer?: boolean;
};

const options: { value: BillingPeriod; label: string }[] = [
  { value: "monthly", label: "Monthly" },
  { value: "yearly", label: "Yearly" },
];

// ── Styles ───────────────────────────────────────────────────

// The grey track: 40px tall, 4px inside, fully rounded.
const trackStyles = "inline-flex h-10 items-center gap-1 rounded-full bg-muted p-1";

// Each part: 32px tall, 16px either side, 14px semibold. The radio button
// is hidden but still works; its focus ring shows on the part.
const optionBaseStyles =
  "inline-flex h-8 cursor-pointer items-center gap-2 rounded-full px-4 text-sm font-semibold " +
  "transition-colors duration-150 has-[:focus-visible]:outline-2 " +
  "has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-primary";

// Chosen: white with a soft shadow and dark text. Not chosen: grey text,
// dark on hover.
const chosenStyles = "bg-surface text-foreground shadow-sm";
const otherStyles = "text-muted-foreground hover:text-foreground";

// "2 months free": a 12px lime pill, as on the pricing badge (9.45 to 1).
const tagStyles = "rounded-full bg-accent px-2 py-0.5 text-xs font-semibold text-primary";

export function BillingPeriodToggle({
  value,
  onChange,
  className,
  showYearlyOffer = true,
}: BillingPeriodToggleProps) {
  const groupName = useId();

  return (
    <fieldset className={className}>
      <legend className="sr-only">Billing period</legend>
      <div className={trackStyles}>
        {options.map((option) => {
          const isChosen = option.value === value;
          let stateStyles = otherStyles;
          if (isChosen) {
            stateStyles = chosenStyles;
          }

          return (
            <label key={option.value} className={`${optionBaseStyles} ${stateStyles}`}>
              <input
                type="radio"
                name={groupName}
                value={option.value}
                checked={isChosen}
                onChange={() => onChange(option.value)}
                className="sr-only"
              />
              {option.label}
              {showYearlyOffer && option.value === "yearly" && (
                <span className={tagStyles}>2 months free</span>
              )}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
