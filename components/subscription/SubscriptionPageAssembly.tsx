"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useVendorCategories } from "@/components/categories/useVendorCategories";
import { useVendorDashboard } from "@/components/dashboard/VendorDashboardProvider";
import { useLiveProductCount } from "@/components/products/useVendorProducts";
import { SettingsHeader } from "@/components/settings/SettingsHeader";
import { BillingHistoryTable } from "@/components/subscription/BillingHistoryTable";
import { BillingPeriodToggle } from "@/components/subscription/BillingPeriodToggle";
import { CurrentPlanCard } from "@/components/subscription/CurrentPlanCard";
import { PlanComparisonGrid } from "@/components/subscription/PlanComparisonGrid";
import { SubscriptionUsagePanel } from "@/components/subscription/SubscriptionUsagePanel";
import { UpgradeDialog } from "@/components/subscription/UpgradeDialog";
import {
  addBillingPeriod,
  billingDescription,
  findPlan,
  isFreePlan,
  nextBillingReference,
  planChange,
  planPrice,
  todayIsoDate,
  type BillingPeriod,
  type BillingRecord,
  type CurrentSubscription,
} from "@/lib/subscription";
import type { PlanId } from "@/lib/types";

// The Subscription page's content (SUB1): the heading, the current plan
// (13.3) beside the usage (13.5), the plans to compare (13.9) with the
// billing period switch (13.6), the billing history (13.12), and the
// confirmation dialog (13.10).
//
// Changing plan is pretend (SUB4): confirming updates the plan, the usage
// limits and the billing history on this page until it is reloaded.
//
// Client Component: it keeps the subscription, the payments, the period
// shown and the plan being confirmed.

/** The plan being confirmed, with its dates worked out when chosen. */
type PlanChoice = {
  planId: PlanId;
  period: BillingPeriod;
  startsOn: string;
  renewsOn: string;
};

// ── Styles ───────────────────────────────────────────────────

// The plan and usage: stacked, then side by side from 1024px (the plan
// a little wider), 24px apart and 24px under the heading.
const overviewStyles = "mt-6 grid gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-start";

// The plans section, 40px below. When "Change plan" jumps here, it stops
// 96px from the top, clear of the dashboard's sticky header.
const plansSectionStyles = "mt-10 scroll-mt-24";

// The section's heading and the switch: stacked on phones, side by side
// from 640px.
const plansHeaderStyles =
  "flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between";
const plansTitleStyles = "font-heading text-xl font-semibold text-foreground";
const plansDescriptionStyles = "mt-1 text-sm text-muted-foreground";

// The cards 24px under the heading; the billing history 40px below.
const gridSpacing = "mt-6";
const historySpacing = "mt-10";

// Where "Change plan" goes.
const plansSectionId = "plans";

export function SubscriptionPageAssembly() {
  const dashboard = useVendorDashboard();
  const { categories } = useVendorCategories();
  const productsUsed = useLiveProductCount();
  const plansHeadingId = useId();

  const [subscription, setSubscription] = useState<CurrentSubscription>(dashboard.subscription);
  const [history, setHistory] = useState<BillingRecord[]>(dashboard.payments);
  const [shownPeriod, setShownPeriod] = useState<BillingPeriod>(dashboard.subscription.period);
  const [statusMessage, setStatusMessage] = useState("");

  // The dialog: the plan being confirmed (kept after closing, so the
  // dialog doesn't empty while it fades), whether it is open, and the
  // payment reference once confirmed.
  const [choice, setChoice] = useState<PlanChoice | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [confirmedReference, setConfirmedReference] = useState<string | undefined>(undefined);

  // After a confirmed change, the button that opened the dialog is off
  // (it is now the current plan), so the keyboard goes to the message on
  // the plan card instead. This runs after the dialog has closed, which is
  // when the browser would otherwise try to return focus to that button.
  const statusRef = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    if (!isDialogOpen && confirmedReference !== undefined) {
      statusRef.current?.focus();
    }
  }, [isDialogOpen, confirmedReference]);

  function choosePlan(planId: PlanId) {
    const startsOn = todayIsoDate();
    setChoice({
      planId,
      period: shownPeriod,
      startsOn,
      renewsOn: addBillingPeriod(startsOn, shownPeriod),
    });
    setConfirmedReference(undefined);
    setIsDialogOpen(true);
  }

  function confirmChoice() {
    if (choice === null) {
      return;
    }
    const plan = findPlan(choice.planId);
    const price = planPrice(plan, choice.period);

    setSubscription({
      planId: choice.planId,
      period: choice.period,
      status: "Active",
      startedOn: choice.startsOn,
      renewsOn: isFreePlan(plan) ? null : choice.renewsOn,
    });

    // A paid plan adds a payment to the history; the free plan doesn't.
    let reference = "";
    if (!isFreePlan(plan)) {
      reference = nextBillingReference(choice.startsOn, history);
      const payment: BillingRecord = {
        reference,
        date: choice.startsOn,
        amount: price,
        description: billingDescription(plan, choice.period),
        status: "Paid",
      };
      setHistory([payment, ...history]);
    }

    setConfirmedReference(reference);
    setStatusMessage(`You're now on the ${plan.name} plan.`);
  }

  function closeDialog() {
    setIsDialogOpen(false);
  }

  return (
    <>
      <SettingsHeader
        title="Subscription"
        description="Your plan, what your store uses of it, and your payments."
      />

      <div className={overviewStyles}>
        <CurrentPlanCard
          subscription={subscription}
          changePlanHref={`#${plansSectionId}`}
          statusMessage={statusMessage}
          statusRef={statusRef}
        />
        <SubscriptionUsagePanel
          planId={subscription.planId}
          productsUsed={productsUsed}
          categoriesUsed={categories.length}
        />
      </div>

      <section
        id={plansSectionId}
        aria-labelledby={plansHeadingId}
        className={plansSectionStyles}
      >
        <div className={plansHeaderStyles}>
          <div>
            <h2 id={plansHeadingId} className={plansTitleStyles}>
              Compare plans
            </h2>
            <p className={plansDescriptionStyles}>
              Change plan at any time. Prices are in Ghana cedis.
            </p>
          </div>
          <BillingPeriodToggle value={shownPeriod} onChange={setShownPeriod} />
        </div>

        <PlanComparisonGrid
          subscription={subscription}
          period={shownPeriod}
          onChoose={choosePlan}
          className={gridSpacing}
        />
      </section>

      <BillingHistoryTable records={history} className={historySpacing} />

      {choice !== null && (
        <UpgradeDialog
          open={isDialogOpen}
          onClose={closeDialog}
          plan={findPlan(choice.planId)}
          period={choice.period}
          change={planChange(subscription, choice.planId, choice.period)}
          startsOn={choice.startsOn}
          renewsOn={choice.renewsOn}
          productsUsed={productsUsed}
          confirmedReference={confirmedReference}
          onConfirm={confirmChoice}
        />
      )}
    </>
  );
}
