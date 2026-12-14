import { BillingPeriodToggle } from "@/components/subscription/BillingPeriodToggle";
import type { BillingPeriod } from "@/lib/subscription";

// How often a plan is paid, in the plan form (15.23): the approved
// BillingPeriodToggle (13.6), Monthly or Yearly, without its "2 months
// free" tag, as the administrator sets each price here.
//
// The toggle names itself "Billing period" for screen readers; the same
// words show above it for everyone else.
//
// Used inside the plan form's Client Component.

type PlanDurationFieldProps = {
  value: BillingPeriod;
  onChange: (period: BillingPeriod) => void;
};

const labelStyles = "mb-2 block text-sm font-medium text-foreground";

export function PlanDurationField({ value, onChange }: PlanDurationFieldProps) {
  return (
    <div>
      {/* Hidden from screen readers: the toggle's own name says the same. */}
      <p aria-hidden="true" className={labelStyles}>
        Billing period
      </p>
      <BillingPeriodToggle value={value} onChange={onChange} showYearlyOffer={false} />
    </div>
  );
}
