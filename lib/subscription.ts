import { sampleSubscription } from "@/lib/dashboard";
import { formatCedis } from "@/lib/format-price";
import { samplePricingPlans } from "@/lib/pricing";
import { sampleVendorCategories } from "@/lib/vendor-categories";

// Everything the Subscription page (Phase 13) knows apart from how it
// looks: the plans with their prices for each billing period, the vendor's
// current plan, their usage, their past payments, and the helpers that
// turn these into words. Plain values and functions, no React.
//
// MOCK DATA (SUB2): like the landing page's pricing (3.24), the prices,
// the yearly offer, the dates and the payment references are invented.
// Nothing is charged: changing plan only changes what this page shows
// until it is reloaded (SUB4).

// ── Plans ────────────────────────────────────────────────────

export type PlanId = "starter" | "growth" | "business";

export type BillingPeriod = "monthly" | "yearly";

export type SubscriptionPlan = {
  id: PlanId;
  /** e.g. "Growth", from the landing page's pricing. */
  name: string;
  /** One short sentence, from the landing page's pricing. */
  description: string;
  /** What the plan includes, from the landing page's pricing. */
  features: string[];
  /** The price in cedis for one month, 0 for the free plan. */
  monthlyPrice: number;
  /** The price in cedis for one year: ten months' worth (SUB3). */
  yearlyPrice: number;
  /** The most products a store can have, or null for no limit. */
  productLimit: number | null;
};

/** The landing page's plan with this name. Its name, description and
    features are used unchanged, so both pages always agree. */
function pricingPlanNamed(name: string) {
  const plan = samplePricingPlans.find((pricingPlan) => pricingPlan.name === name);
  if (plan === undefined) {
    throw new Error(`No pricing plan called ${name}`);
  }
  return plan;
}

/** A plan built from the landing page's pricing and its numbers here.
    The monthly prices must match the landing page's (GH₵0, GH₵49 and
    GH₵129); a yearly price is ten monthly payments (SUB3). */
function buildPlan(
  id: PlanId,
  name: string,
  monthlyPrice: number,
  productLimit: number | null,
): SubscriptionPlan {
  const pricingPlan = pricingPlanNamed(name);
  return {
    id,
    name,
    description: pricingPlan.description,
    features: pricingPlan.features,
    monthlyPrice,
    yearlyPrice: monthlyPrice * 10,
    productLimit,
  };
}

/** The three plans, cheapest first. The order also decides whether a
    change is an upgrade (to a later plan) or a downgrade. */
export const subscriptionPlans: SubscriptionPlan[] = [
  buildPlan("starter", "Starter", 0, 10),
  buildPlan("growth", "Growth", 49, 100),
  buildPlan("business", "Business", 129, null),
];

export function findPlan(id: PlanId): SubscriptionPlan {
  const plan = subscriptionPlans.find((subscriptionPlan) => subscriptionPlan.id === id);
  if (plan === undefined) {
    throw new Error(`No plan with the id ${id}`);
  }
  return plan;
}

/** Whether a plan costs nothing. */
export function isFreePlan(plan: SubscriptionPlan): boolean {
  return plan.monthlyPrice === 0;
}

/** The plan's price for one billing period, in cedis. */
export function planPrice(plan: SubscriptionPlan, period: BillingPeriod): number {
  if (period === "yearly") {
    return plan.yearlyPrice;
  }
  return plan.monthlyPrice;
}

/** The words after a price: "/ month", "/ year", or "forever" for the free
    plan, as on the landing page (PRF2). */
export function priceSuffix(plan: SubscriptionPlan, period: BillingPeriod): string {
  if (isFreePlan(plan)) {
    return "forever";
  }
  if (period === "yearly") {
    return "/ year";
  }
  return "/ month";
}

/** How much a year of the plan saves against paying monthly, in cedis:
    two months' worth for a paid plan, 0 for the free one. */
export function yearlySaving(plan: SubscriptionPlan): number {
  return plan.monthlyPrice * 12 - plan.yearlyPrice;
}

/** "Monthly" or "Yearly". */
export function billingPeriodLabel(period: BillingPeriod): string {
  if (period === "yearly") {
    return "Yearly";
  }
  return "Monthly";
}

/** e.g. "GH₵49 / month", "GH₵490 / year" or "GH₵0 forever". */
export function priceText(plan: SubscriptionPlan, period: BillingPeriod): string {
  return `${formatCedis(planPrice(plan, period))} ${priceSuffix(plan, period)}`;
}

/** "Up to 100 products" or "Unlimited products". */
export function productLimitText(plan: SubscriptionPlan): string {
  if (plan.productLimit === null) {
    return "Unlimited products";
  }
  return `Up to ${plan.productLimit} products`;
}

// ── The vendor's subscription ────────────────────────────────

export type SubscriptionStatus = "Active";

export type CurrentSubscription = {
  planId: PlanId;
  period: BillingPeriod;
  status: SubscriptionStatus;
  /** When this plan started, as YYYY-MM-DD. */
  startedOn: string;
  /** When it renews (or ends, if not renewed), as YYYY-MM-DD. */
  renewsOn: string;
};

/** Ama's Fashion is on Growth, paid monthly, as the overview's
    Subscription card shows (7.23): same plan, status and renewal date. */
export const initialSubscription: CurrentSubscription = {
  planId: "growth",
  period: "monthly",
  status: "Active",
  startedOn: "2026-09-12",
  renewsOn: sampleSubscription.renewsOn,
};

// ── Usage ────────────────────────────────────────────────────

/** How much of the store the plan covers right now. The product count is
    the overview's (7.23); categories are the vendor's sample categories
    (Phase 9), which no plan limits. */
export const sampleUsage = {
  products: sampleSubscription.productsUsed,
  categories: sampleVendorCategories.length,
};

/** Whether the store has more products than a plan allows, so it can't
    move to that plan until some are archived. */
export function hasTooManyProducts(plan: SubscriptionPlan, productsUsed: number): boolean {
  return plan.productLimit !== null && productsUsed > plan.productLimit;
}

// ── Changing plan ────────────────────────────────────────────

/** What a plan card's button does, from the current plan's point of view. */
export type PlanChange =
  /** This plan and period are the current ones: nothing to do. */
  | "current"
  /** The same plan, billed the other way. */
  | "switchPeriod"
  /** A plan later in the list. */
  | "upgrade"
  /** A plan earlier in the list. */
  | "downgrade";

export function planChange(
  current: CurrentSubscription,
  planId: PlanId,
  period: BillingPeriod,
): PlanChange {
  if (planId === current.planId) {
    // The free plan has no billing period, so it is the same plan either way.
    if (period === current.period || isFreePlan(findPlan(planId))) {
      return "current";
    }
    return "switchPeriod";
  }

  const currentIndex = subscriptionPlans.findIndex((plan) => plan.id === current.planId);
  const newIndex = subscriptionPlans.findIndex((plan) => plan.id === planId);
  if (newIndex > currentIndex) {
    return "upgrade";
  }
  return "downgrade";
}

/** The plan card's button words, e.g. "Upgrade to Business". */
export function planActionLabel(change: PlanChange, plan: SubscriptionPlan, period: BillingPeriod): string {
  if (change === "current") {
    return "Your current plan";
  }
  if (change === "switchPeriod") {
    return `Switch to ${billingPeriodLabel(period).toLowerCase()} billing`;
  }
  if (change === "upgrade") {
    return `Upgrade to ${plan.name}`;
  }
  return `Switch to ${plan.name}`;
}

// ── Dates ────────────────────────────────────────────────────

/** Today's date as YYYY-MM-DD, in the vendor's own time zone. */
export function todayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/** The date one billing period after a YYYY-MM-DD date. A month after
    31 January is the last day of February, not 3 March. */
export function addBillingPeriod(isoDate: string, period: BillingPeriod): string {
  const [year = 0, month = 1, day = 1] = isoDate.split("-").map(Number);

  let newYear = year;
  let newMonth = month;
  if (period === "yearly") {
    newYear = year + 1;
  } else if (month === 12) {
    newYear = year + 1;
    newMonth = 1;
  } else {
    newMonth = month + 1;
  }

  // Day 0 of the next month is the last day of this one.
  const lastDay = new Date(Date.UTC(newYear, newMonth, 0)).getUTCDate();
  const newDay = Math.min(day, lastDay);
  return `${newYear}-${String(newMonth).padStart(2, "0")}-${String(newDay).padStart(2, "0")}`;
}

/** "12 January 2027" from "2027-01-12". Worked out in UTC, so the server
    and the browser always write the same day. */
export function formatLongDate(isoDate: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${isoDate}T00:00:00Z`));
}

// ── Billing history ──────────────────────────────────────────

export type PaymentStatus = "Paid" | "Failed" | "Refunded";

export type BillingRecord = {
  /** The payment reference, unique, e.g. "DWD-260912-4821". */
  reference: string;
  /** As YYYY-MM-DD. */
  date: string;
  /** In cedis. */
  amount: number;
  /** What was paid for, e.g. "Growth, monthly". */
  description: string;
  status: PaymentStatus;
};

/** Ama's Fashion's payments since moving to Growth, newest first. One
    payment failed and was paid the next day. Invented references. */
export const sampleBillingHistory: BillingRecord[] = [
  { reference: "DWD-261212-7305", date: "2026-12-12", amount: 49, description: "Growth, monthly", status: "Paid" },
  { reference: "DWD-261112-5190", date: "2026-11-12", amount: 49, description: "Growth, monthly", status: "Paid" },
  { reference: "DWD-261013-3368", date: "2026-10-13", amount: 49, description: "Growth, monthly", status: "Paid" },
  { reference: "DWD-261012-2954", date: "2026-10-12", amount: 49, description: "Growth, monthly", status: "Failed" },
  { reference: "DWD-260912-4821", date: "2026-09-12", amount: 49, description: "Growth, monthly", status: "Paid" },
];

/** A new payment reference for a plan change made on this page, e.g.
    "DWD-261214-0001". The number counts up from the payments already
    listed, so it never repeats one. */
export function nextBillingReference(isoDate: string, history: BillingRecord[]): string {
  const datePart = isoDate.slice(2).replaceAll("-", "");
  const sequence = String(history.length + 1).padStart(4, "0");
  return `DWD-${datePart}-${sequence}`;
}

/** e.g. "Business, yearly". */
export function billingDescription(plan: SubscriptionPlan, period: BillingPeriod): string {
  return `${plan.name}, ${billingPeriodLabel(period).toLowerCase()}`;
}
