import { useId } from "react";
import {
  fieldBaseClasses,
  fieldErrorClasses,
  fieldNormalClasses,
  fieldWhiteClasses,
} from "@/components/ui/Input";

// The plan's price in the plan form (15.22): a 48px box with "GH₵" fixed
// at its start, so only the number is typed. The approved Input's own
// looks (exported for boxes like this), with its label, help and error
// lines. The check is checkPlanPrice in lib/admin.ts: required, 0 or
// more, at most 2 decimal places.
//
// Used inside the plan form's Client Component.

type PlanPriceFieldProps = {
  value: string;
  onChange: (value: string) => void;
  error?: string;
};

// ── Styles ───────────────────────────────────────────────────

// The same label, help and error styles as the approved Input.
const labelStyles = "mb-2 block text-sm font-medium text-foreground";
const helperStyles = "mt-1.5 text-sm text-muted-foreground";
const errorStyles = "mt-1.5 text-sm text-error";

const boxWrapper = "relative";

// "GH₵" inside the box on the left, 16px from the edge, grey.
const currencyStyles =
  "pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-base text-muted-foreground";

// Room on the left for "GH₵", and digits that line up.
const priceSpacing = "pl-14 tabular-nums";

export function PlanPriceField({ value, onChange, error }: PlanPriceFieldProps) {
  const inputId = useId();
  const messageId = `${inputId}-message`;

  let stateClasses = fieldNormalClasses;
  if (error) {
    stateClasses = fieldErrorClasses;
  }
  const inputClasses = [fieldBaseClasses, fieldWhiteClasses, stateClasses, priceSpacing].join(" ");

  return (
    <div>
      <label htmlFor={inputId} className={labelStyles}>
        Price
        <span aria-hidden="true" className="text-error">
          {" *"}
        </span>
      </label>

      <div className={boxWrapper}>
        {/* Read as part of the label instead: "Price, in Ghana cedis". */}
        <span aria-hidden="true" className={currencyStyles}>
          GH₵
        </span>
        <input
          id={inputId}
          name="price"
          type="text"
          // A number keyboard with a decimal point on phones. type="text"
          // keeps exactly what was typed, so "49.5" isn't changed to "49.50".
          inputMode="decimal"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-label="Price, in Ghana cedis"
          aria-invalid={error ? true : undefined}
          aria-describedby={messageId}
          autoComplete="off"
          required
          className={inputClasses}
        />
      </div>

      {error && (
        <p id={messageId} className={errorStyles}>
          {error}
        </p>
      )}
      {!error && (
        <p id={messageId} className={helperStyles}>
          For one billing period. Use 0 for a free plan.
        </p>
      )}
    </div>
  );
}
