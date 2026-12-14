import { Checkbox } from "@/components/ui/Checkbox";
import { Input } from "@/components/ui/Input";
import { largestProductLimit } from "@/lib/admin";

// The most products a store on this plan can have (15.24): a number box,
// the approved Input, and an "Unlimited products" Checkbox under it.
// Ticking Unlimited turns the number box off. The check is
// checkProductLimit in lib/admin.ts: a whole number from 1 to 100,000.
//
// Used inside the plan form's Client Component.

type PlanLimitFieldProps = {
  value: string;
  onChange: (value: string) => void;
  unlimited: boolean;
  onUnlimitedChange: (unlimited: boolean) => void;
  error?: string;
};

export function PlanLimitField({
  value,
  onChange,
  unlimited,
  onUnlimitedChange,
  error,
}: PlanLimitFieldProps) {
  let helperText = "A whole number, e.g. 100.";
  if (unlimited) {
    helperText = "Stores on this plan can add as many products as they like.";
  }

  return (
    <div>
      <Input
        label="Product limit"
        name="productLimit"
        type="number"
        // Whole numbers only: no decimal point on phone keyboards.
        inputMode="numeric"
        min={1}
        max={largestProductLimit}
        step={1}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        disabled={unlimited}
        helperText={helperText}
        error={error}
      />
      <Checkbox
        label="Unlimited products"
        checked={unlimited}
        onChange={(event) => onUnlimitedChange(event.target.checked)}
        className="mt-3"
      />
    </div>
  );
}
