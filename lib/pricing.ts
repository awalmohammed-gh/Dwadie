import { formatCedis } from "@/lib/format-price";
import { authLinks } from "@/lib/navigation";
import type { PlanFeatureKey, PlanId, PricingPlan } from "@/lib/types";

// Dwadie's plans (3.24, 17.17). The one place their names, prices, product
// limits and features are written. Everything else reads them from here:
//
//   the pricing section on /start-selling   samplePricingPlans, below
//   the vendor's Subscription page          lib/subscription.ts
//   the dashboard overview's plan card      lib/dashboard.ts
//   the admin's Plans page                  lib/admin.ts
//
// So changing a price here changes it everywhere.
//
// MOCK PRICING (3.24 brief: "mock pricing only"): the plans are invented
// examples, not Dwadie's real prices. The project owner replaces them
// before launch.

// ── Features ─────────────────────────────────────────────────

export type PlanFeatureDetails = {
  key: PlanFeatureKey;
  /** The words on the pricing section and beside the admin's switch. */
  label: string;
  /** The grey line under the admin's switch. */
  description: string;
};

/** The features a plan can include, in the order they are listed. */
export const planFeatures: PlanFeatureDetails[] = [
  {
    key: "featuredListing",
    label: "Featured in category listings",
    description: "The business can appear at the top of its marketplace category.",
  },
  {
    key: "visitInsights",
    label: "Store visit insights",
    description: "The owner sees the Analytics page with views and WhatsApp clicks.",
  },
  {
    key: "verifiedBadge",
    label: "Verified business badge",
    description: "A badge on the storefront once the business has been checked.",
  },
  {
    key: "prioritySupport",
    label: "Priority support",
    description: "Questions from the business are answered first.",
  },
];

/** What every plan includes. Listed on the first plan only: the others say
    "Everything in…". */
const everyPlanIncludes = ["Your own store link", "Orders on WhatsApp"];

// ── Plans ────────────────────────────────────────────────────

export type Plan = {
  id: PlanId;
  name: string;
  /** One short sentence. */
  description: string;
  /** In cedis, 0 for the free plan. */
  monthlyPrice: number;
  /** The most products a store can have, or null for no limit. */
  productLimit: number | null;
  /** Every feature the plan includes, with those of the plans before it. */
  features: PlanFeatureKey[];
  /** The plan the pricing section points out. */
  recommended?: boolean;
};

/** The plans, cheapest first. Each includes everything in the one before. */
export const plans: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    description: "For trying Dwadie with a few products.",
    monthlyPrice: 0,
    productLimit: 10,
    features: [],
  },
  {
    id: "growth",
    name: "Growth",
    description: "For businesses selling every week.",
    monthlyPrice: 49,
    productLimit: 100,
    features: ["featuredListing", "visitInsights"],
    recommended: true,
  },
  {
    id: "business",
    name: "Business",
    description: "For established shops with a big range.",
    monthlyPrice: 129,
    productLimit: null,
    features: ["featuredListing", "visitInsights", "verifiedBadge", "prioritySupport"],
  },
];

export function planWithId(id: PlanId): Plan {
  const plan = plans.find((candidate) => candidate.id === id);
  if (plan === undefined) {
    throw new Error(`No plan with the id ${id}`);
  }
  return plan;
}

/** "Up to 100 products" or "Unlimited products". */
export function planLimitText(productLimit: number | null): string {
  if (productLimit === null) {
    return "Unlimited products";
  }
  return `Up to ${productLimit.toLocaleString("en-GB")} products`;
}

/** What a plan includes, as short lines. "Everything in…" comes first, so
    the plan reads as building on the one before (PRF3), then only what it
    adds. */
export function planFeatureLines(plan: Plan): string[] {
  const previousPlan = plans[plans.indexOf(plan) - 1];
  const limitLine = planLimitText(plan.productLimit);
  if (previousPlan === undefined) {
    return [limitLine, ...everyPlanIncludes];
  }

  const addedLines = planFeatures
    .filter(
      ({ key }) => plan.features.includes(key) && !previousPlan.features.includes(key),
    )
    .map((feature) => feature.label);
  return [`Everything in ${previousPlan.name}`, limitLine, ...addedLines];
}

// ── The pricing section ──────────────────────────────────────

/** The plans as the pricing section's cards show them. Every button goes to
    the sign-up page. */
export const samplePricingPlans: PricingPlan[] = plans.map((plan) => {
  const isFree = plan.monthlyPrice === 0;

  // "forever", not "/ month": a free plan priced per month sounds like it
  // might start charging. Matches the final banner's "Free forever starter
  // plan" (3.52, PRF2).
  let period = "/ month";
  let actionLabel = `Choose ${plan.name}`;
  if (isFree) {
    period = "forever";
    actionLabel = "Start for free";
  }

  return {
    name: plan.name,
    description: plan.description,
    price: formatCedis(plan.monthlyPrice),
    period,
    features: planFeatureLines(plan),
    actionLabel,
    actionHref: authLinks.startSelling.href,
    recommended: plan.recommended,
  };
});
