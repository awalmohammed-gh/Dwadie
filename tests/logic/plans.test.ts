import { expect, test } from "@playwright/test";
import { sampleManagedPlans } from "@/lib/admin";
import { formatCedis } from "@/lib/format-price";
import { plans, samplePricingPlans } from "@/lib/pricing";
import {
  addBillingPeriod,
  findPlan,
  hasTooManyProducts,
  planChange,
  subscriptionPlans,
  type CurrentSubscription,
} from "@/lib/subscription";

// Dwadie's plans. Prices are checked against lib/pricing.ts rather than
// written here, so changing a price there doesn't break these tests.

test("every page shows the same plans", () => {
  expect(samplePricingPlans.map(({ name, price }) => [name, price])).toEqual(
    plans.map((plan) => [plan.name, formatCedis(plan.monthlyPrice)]),
  );
  expect(subscriptionPlans.map(({ id, monthlyPrice, productLimit }) => [id, monthlyPrice, productLimit])).toEqual(
    plans.map((plan) => [plan.id, plan.monthlyPrice, plan.productLimit]),
  );
  expect(sampleManagedPlans.map(({ id, price, productLimit }) => [id, price, productLimit])).toEqual(
    plans.map((plan) => [plan.id, plan.monthlyPrice, plan.productLimit]),
  );
});

test("each plan costs more and includes everything in the one before", () => {
  plans.slice(1).forEach((plan, index) => {
    const previous = plans[index];
    expect(plan.monthlyPrice).toBeGreaterThan(previous?.monthlyPrice ?? 0);
    expect(plan.features).toEqual(expect.arrayContaining(previous?.features ?? []));
  });
});

test("a year costs ten months", () => {
  for (const plan of subscriptionPlans) {
    expect(plan.yearlyPrice).toBe(plan.monthlyPrice * 10);
  }
});

test("a plan's limit is allowed, one product more is not", () => {
  const starter = findPlan("starter");
  const limit = starter.productLimit ?? 0;
  expect(hasTooManyProducts(starter, limit)).toBe(false);
  expect(hasTooManyProducts(starter, limit + 1)).toBe(true);
  expect(hasTooManyProducts(findPlan("business"), 1_000_000)).toBe(false);
});

test("moving between plans is called what it is", () => {
  const onGrowth: CurrentSubscription = {
    planId: "growth",
    period: "monthly",
    status: "Active",
    startedOn: "2026-09-12",
    renewsOn: "2027-01-12",
  };
  expect(planChange(onGrowth, "growth", "monthly")).toBe("current");
  expect(planChange(onGrowth, "growth", "yearly")).toBe("switchPeriod");
  expect(planChange(onGrowth, "business", "monthly")).toBe("upgrade");
  expect(planChange(onGrowth, "starter", "monthly")).toBe("downgrade");
  // A plan that ran out can be taken again.
  expect(planChange({ ...onGrowth, status: "Expired" }, "growth", "monthly")).toBe("renew");
});

test("the next payment falls on a real date", () => {
  expect(addBillingPeriod("2026-12-12", "monthly")).toBe("2027-01-12");
  expect(addBillingPeriod("2027-01-31", "monthly")).toBe("2027-02-28");
  expect(addBillingPeriod("2028-01-31", "monthly")).toBe("2028-02-29");
  expect(addBillingPeriod("2028-02-29", "yearly")).toBe("2029-02-28");
});

test("prices are written the Ghanaian way", () => {
  expect([0, 248, 1290, 24.5, 1264.5].map(formatCedis)).toEqual([
    "GH₵0.00",
    "GH₵248.00",
    "GH₵1,290.00",
    "GH₵24.50",
    "GH₵1,264.50",
  ]);
});
