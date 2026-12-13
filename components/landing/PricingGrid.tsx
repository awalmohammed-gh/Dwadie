import { PricingCard } from "@/components/landing/PricingCard";
import type { PricingPlan } from "@/lib/types";

// Server Component (3.24): no state or browser code.
// The pricing plans side by side. Lays out the approved PricingCard (3.22),
// unchanged, once per plan. The section heading above it comes from
// SectionHeading on the landing page (3.33).
// Mock pricing only: the plans come from `samplePricingPlans` (lib/pricing.ts).

type PricingGridProps = {
  /** The plans to show, in order. */
  plans: PricingPlan[];
  /** For layout only (outer spacing), e.g. from the landing page (3.33). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────
//   grid grid-cols-1 gap-6 → phones and tablets: one card under another,
//                            24px apart
//   mx-auto max-w-md       → …at most 448px wide and centred, so a single
//                            card doesn't stretch across a tablet screen
//   lg:max-w-none lg:grid-cols-3
//                          → from 1024px: three equal columns, full width
//   pt-3                   → 12px of room above, for the half of the
//                            "Recommended" badge that sits above its card
// Equal heights and aligned features: each card spans three rows of this
// grid (top, features, button) and shares them with its neighbours (see
// PricingCard). Rows are as tall as the tallest card's part, so every
// feature list starts, and every button sits, on the same line.
const gridStyles =
  "grid grid-cols-1 gap-6 mx-auto max-w-md " +
  "lg:max-w-none lg:grid-cols-3 " +
  "pt-3";

export function PricingGrid({ plans, className }: PricingGridProps) {
  const gridClasses = [gridStyles, className].filter(Boolean).join(" ");

  // Plain <div> and <article>s rather than a list: the cards must be direct
  // children of the grid to share its rows. Each plan name is unique, so it's
  // a stable key.
  return (
    <div className={gridClasses}>
      {plans.map((plan) => (
        <PricingCard key={plan.name} plan={plan} />
      ))}
    </div>
  );
}
