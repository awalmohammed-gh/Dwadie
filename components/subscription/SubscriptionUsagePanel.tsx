import { useId } from "react";
import { UsageMetric } from "@/components/subscription/UsageMetric";
import { findPlan } from "@/lib/subscription";
import type { PlanId } from "@/lib/types";

// What the store uses of its plan (13.5): the products, which every plan
// limits, and the categories, which none does, each as a usage metric
// (13.4) with its limit stated plainly.
//
// Server Component: no state.

type SubscriptionUsagePanelProps = {
  /** The current plan, which sets the limits. */
  planId: PlanId;
  productsUsed: number;
  categoriesUsed: number;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// The same white panel as the current plan card.
const panelStyles = "rounded-xl border border-border bg-surface p-6";

// 18px heading and a 14px grey line, like the settings panels (12.4).
const titleStyles = "font-heading text-lg font-semibold text-foreground";
const descriptionStyles = "mt-1 text-sm text-muted-foreground";

// The metrics one under another, 24px apart, 24px under the heading.
const metricsStyles = "mt-6 flex flex-col gap-6";

export function SubscriptionUsagePanel({
  planId,
  productsUsed,
  categoriesUsed,
  className,
}: SubscriptionUsagePanelProps) {
  const headingId = useId();
  const plan = findPlan(planId);
  const panelClasses = [panelStyles, className].filter(Boolean).join(" ");

  return (
    <section aria-labelledby={headingId} className={panelClasses}>
      <h2 id={headingId} className={titleStyles}>
        Usage
      </h2>
      <p className={descriptionStyles}>What your store uses of the {plan.name} plan.</p>

      <div className={metricsStyles}>
        <UsageMetric label="Products" used={productsUsed} limit={plan.productLimit} unit="products" />
        <UsageMetric label="Categories" used={categoriesUsed} limit={null} unit="categories" />
      </div>
    </section>
  );
}
