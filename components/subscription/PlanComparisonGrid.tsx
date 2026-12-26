import { PlanComparisonCard } from "@/components/subscription/PlanComparisonCard";
import {
  planActionLabel,
  planChange,
  subscriptionPlans,
  type BillingPeriod,
  type CurrentSubscription,
} from "@/lib/subscription";
import type { PlanId } from "@/lib/types";

// The plans side by side (13.9): one comparison card (13.8) per plan,
// cheapest first. One column on phones and tablets (at most 448px wide,
// centred), three from 1024px, as the landing page's pricing grid (3.24).
// The cards' rows line up, so every feature list starts, and every button
// sits, at the same height.
//
// Server Component: no state.

type PlanComparisonGridProps = {
  subscription: CurrentSubscription;
  /** The billing period the prices are shown for. */
  period: BillingPeriod;
  /** Called with the plan chosen, for the confirmation (13.10). */
  onChoose: (planId: PlanId) => void;
  /** For layout only (outer spacing). */
  className?: string;
};

// One column at most 448px wide on phones and tablets; three full width
// columns from 1024px; 24px apart; 12px on top for the "Your plan" tag
// that sits half above its card.
const gridStyles =
  "mx-auto grid max-w-md grid-cols-1 gap-6 pt-3 lg:max-w-none lg:grid-cols-3";

export function PlanComparisonGrid({
  subscription,
  period,
  onChoose,
  className,
}: PlanComparisonGridProps) {
  const gridClasses = [gridStyles, className].filter(Boolean).join(" ");

  return (
    <div className={gridClasses}>
      {subscriptionPlans.map((plan) => {
        const change = planChange(subscription, plan.id, period);
        return (
          <PlanComparisonCard
            key={plan.id}
            plan={plan}
            period={period}
            change={change}
            actionLabel={planActionLabel(change, plan, period)}
            onChoose={() => onChoose(plan.id)}
          />
        );
      })}
    </div>
  );
}
