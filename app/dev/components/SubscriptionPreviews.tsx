"use client";

// Preview only, not part of the component library.
//
// The Phase 13 previews on /dev/components: every part of the Subscription
// page with its cases, and a link to the real page. Nothing here changes
// the page's plan.

import { useState, type ReactNode } from "react";
import { BillingHistoryRow } from "@/components/subscription/BillingHistoryRow";
import { BillingHistoryTable } from "@/components/subscription/BillingHistoryTable";
import { BillingPeriodToggle } from "@/components/subscription/BillingPeriodToggle";
import { CurrentPlanCard } from "@/components/subscription/CurrentPlanCard";
import { CurrentPlanHeading } from "@/components/subscription/CurrentPlanHeading";
import { PlanComparisonCard } from "@/components/subscription/PlanComparisonCard";
import { PlanComparisonGrid } from "@/components/subscription/PlanComparisonGrid";
import { PlanFeatureItem } from "@/components/subscription/PlanFeatureItem";
import { SubscriptionDateItem } from "@/components/subscription/SubscriptionDateItem";
import { SubscriptionUsagePanel } from "@/components/subscription/SubscriptionUsagePanel";
import { UpgradeDialog } from "@/components/subscription/UpgradeDialog";
import { UsageMetric } from "@/components/subscription/UsageMetric";
import { useVendorDashboard } from "@/components/dashboard/VendorDashboardProvider";
import { useLiveProductCount } from "@/components/products/useVendorProducts";
import { Button } from "@/components/ui/Button";
import { ButtonLink } from "@/components/ui/ButtonLink";
import {
  findPlan,
  sampleBillingHistory,
  type BillingPeriod,
  type BillingRecord,
  type CurrentSubscription,
} from "@/lib/subscription";
import {
  caseLabelStyles,
  caseStrip,
  casesGrid,
  phaseHeadingStyles,
  previewNoteStyles,
  sectionDescriptionStyles,
  sectionStyles,
  sectionTitleStyles,
} from "./storefront-preview-styles";
import type { PlanId } from "@/lib/types";

// ── Styles ───────────────────────────────────────────────────

// A grey area like the dashboard's page background.
const dashboardBackground = "mt-6 rounded-xl bg-background p-4 sm:p-6";

// Parts at a laptop column's width.
const columnWidth = "max-w-xl";

// A single card in a grid of its own, so its rows still line up.
const singleCardGrid = "mt-6 grid max-w-sm grid-cols-1 pt-3";

// Buttons that open the dialog, in a row.
const buttonRow = "mt-6 flex flex-wrap gap-3";

// ── Placeholder content (preview only) ───────────────────────

// The free plan, for the "free" cases.
const starterSubscription: CurrentSubscription = {
  planId: "starter",
  period: "monthly",
  status: "Active",
  startedOn: "2026-11-02",
  renewsOn: "2026-12-02",
};

// One of each payment status.
const refundedRecord: BillingRecord = {
  reference: "DWD-260815-1042",
  date: "2026-08-15",
  amount: 129,
  description: "Business, monthly",
  status: "Refunded",
};

// The dialog's sample dates (fixed, so the preview reads the same every day).
const previewStartsOn = "2026-12-14";
const previewRenewsOn = {
  monthly: "2027-01-14",
  yearly: "2027-12-14",
};

type PreviewSectionProps = {
  title: string;
  description: string;
  children: ReactNode;
};

/** One titled section, like the preview page's own. */
function PreviewSection({ title, description, children }: PreviewSectionProps) {
  return (
    <section className={sectionStyles}>
      <h2 className={sectionTitleStyles}>{title}</h2>
      <p className={sectionDescriptionStyles}>{description}</p>
      {children}
    </section>
  );
}

/** One dialog case: which plan, which period, and what it does. */
type DialogCase = {
  planId: PlanId;
  period: BillingPeriod;
};

export function SubscriptionPreviews() {
  const { business, subscription, categories } = useVendorDashboard();
  const productsUsed = useLiveProductCount();
  // 13.6: the switch on its own; 13.8 and 13.9 follow it.
  const [period, setPeriod] = useState<BillingPeriod>("monthly");

  // 13.10: the dialog case shown, whether it is open, and whether the
  // pretend confirmation happened.
  const [dialogCase, setDialogCase] = useState<DialogCase>({ planId: "business", period: "yearly" });
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [confirmedReference, setConfirmedReference] = useState<string | undefined>(undefined);
  const [lastChoice, setLastChoice] = useState("Nothing chosen yet");

  function openDialog(planId: PlanId, dialogPeriod: BillingPeriod) {
    setDialogCase({ planId, period: dialogPeriod });
    setConfirmedReference(undefined);
    setIsDialogOpen(true);
  }

  // The preview's confirmation gives a sample reference, or none for the
  // free plan.
  function confirmPreview() {
    let reference = "DWD-261214-0006";
    if (dialogCase.planId === "starter") {
      reference = "";
    }
    setConfirmedReference(reference);
  }

  const dialogPlan = findPlan(dialogCase.planId);
  let dialogChange: "upgrade" | "downgrade" | "switchPeriod" = "upgrade";
  if (dialogCase.planId === "starter") {
    dialogChange = "downgrade";
  }
  if (dialogCase.planId === "growth") {
    dialogChange = "switchPeriod";
  }

  return (
    <>
      {/* ── Phase 13: Subscriptions ─────────────────────────── */}
      <p className={phaseHeadingStyles}>Phase 13: Subscriptions</p>

      <PreviewSection
        title="13.1 CurrentPlanHeading"
        description="A 13px grey line, the plan's name as a 24px heading, and its status in the approved Badge."
      >
        <div className={casesGrid}>
          <div className={caseStrip}>
            <p className={caseLabelStyles}>Paid plan</p>
            <CurrentPlanHeading planName="Growth" status="Active" />
          </div>
          <div className={caseStrip}>
            <p className={caseLabelStyles}>Long plan name on a narrow card</p>
            <div className="max-w-48">
              <CurrentPlanHeading planName="Business" status="Active" />
            </div>
          </div>
        </div>
      </PreviewSection>

      <PreviewSection
        title="13.2 SubscriptionDateItem"
        description="A 13px grey label over a 15px date, written out in full."
      >
        <dl className={casesGrid}>
          <SubscriptionDateItem label="Started on" date="2026-09-12" className={caseStrip} />
          <SubscriptionDateItem label="Renews on" date="2027-01-12" className={caseStrip} />
        </dl>
      </PreviewSection>

      <PreviewSection
        title="13.3 CurrentPlanCard"
        description="The plan, its price and billing, the dates and Change plan. A free plan has no renewal date. The second card shows the message after a change."
      >
        <div className={`${dashboardBackground} grid gap-6 lg:grid-cols-2`}>
          <CurrentPlanCard
            subscription={subscription}
            changePlanHref="#plans-preview"
            statusMessage=""
          />
          <CurrentPlanCard
            subscription={starterSubscription}
            changePlanHref="#plans-preview"
            statusMessage="You're now on the Starter plan."
          />
        </div>
      </PreviewSection>

      <PreviewSection
        title="13.4 UsageMetric"
        description="The label, how many are used and allowed, the approved usage bar, and what is left. Amber from 80%; no bar without a limit."
      >
        <div className={casesGrid}>
          <div className={caseStrip}>
            <p className={caseLabelStyles}>48 of 100</p>
            <UsageMetric label="Products" used={48} limit={100} unit="products" />
          </div>
          <div className={caseStrip}>
            <p className={caseLabelStyles}>Near the limit</p>
            <UsageMetric label="Products" used={9} limit={10} unit="products" />
          </div>
          <div className={caseStrip}>
            <p className={caseLabelStyles}>At the limit</p>
            <UsageMetric label="Products" used={100} limit={100} unit="products" />
          </div>
          <div className={caseStrip}>
            <p className={caseLabelStyles}>No limit</p>
            <UsageMetric label="Categories" used={6} limit={null} unit="categories" />
          </div>
        </div>
      </PreviewSection>

      <PreviewSection
        title="13.5 SubscriptionUsagePanel"
        description="The store's products and categories against its plan. On Growth, then on Business, where products have no limit."
      >
        <div className={`${dashboardBackground} grid gap-6 lg:grid-cols-2`}>
          <SubscriptionUsagePanel
            planId="growth"
            productsUsed={productsUsed}
            categoriesUsed={categories.length}
          />
          <SubscriptionUsagePanel
            planId="business"
            productsUsed={productsUsed}
            categoriesUsed={categories.length}
          />
        </div>
      </PreviewSection>

      <PreviewSection
        title="13.6 BillingPeriodToggle"
        description="A compact two part switch. Use it here: the cards in 13.8 and 13.9 follow it. Arrow keys move between the two."
      >
        <BillingPeriodToggle value={period} onChange={setPeriod} className="mt-6" />
        <p className={previewNoteStyles}>Chosen: {period}</p>
      </PreviewSection>

      <PreviewSection
        title="13.7 PlanFeatureItem"
        description="A green check and a 14px label. A long label wraps with the check beside its first line."
      >
        <ul role="list" className={`mt-6 space-y-3 ${columnWidth}`}>
          <PlanFeatureItem>Up to 100 products</PlanFeatureItem>
          <PlanFeatureItem>
            Featured in category listings, so shoppers browsing a category see your store near the top
          </PlanFeatureItem>
        </ul>
      </PreviewSection>

      <PreviewSection
        title="13.8 PlanComparisonCard"
        description="The approved pricing card's look for a vendor with a plan: the current plan outlined and its button off; an upgrade with the solid button."
      >
        <div className={casesGrid}>
          <div className={singleCardGrid}>
            <PlanComparisonCard
              plan={findPlan("growth")}
              period={period}
              change="current"
              actionLabel="Your current plan"
              onChoose={() => {}}
            />
          </div>
          <div className={singleCardGrid}>
            <PlanComparisonCard
              plan={findPlan("business")}
              period={period}
              change="upgrade"
              actionLabel="Upgrade to Business"
              onChoose={() => setLastChoice("Upgrade to Business")}
            />
          </div>
        </div>
        <p className={previewNoteStyles}>Last pressed: {lastChoice}</p>
      </PreviewSection>

      <PreviewSection
        title="13.9 PlanComparisonGrid"
        description="The three plans, one column on phones and tablets, three from 1024px, with their rows lined up. For a vendor on Growth."
      >
        <div id="plans-preview" className={dashboardBackground}>
          <PlanComparisonGrid
            subscription={subscription}
            period={period}
            onChoose={(planId) => setLastChoice(`${findPlan(planId).name} (${period})`)}
          />
        </div>
      </PreviewSection>

      <PreviewSection
        title="13.10 UpgradeDialog"
        description="The chosen plan, price, billing period and dates, then a pretend confirmation. Switching to Starter is blocked: the sample store has 48 products."
      >
        <div className={buttonRow}>
          <Button onClick={() => openDialog("business", "yearly")}>Upgrade to Business, yearly</Button>
          <Button variant="outline" onClick={() => openDialog("growth", "yearly")}>
            Switch Growth to yearly
          </Button>
          <Button variant="outline" onClick={() => openDialog("starter", "monthly")}>
            Switch to Starter
          </Button>
        </div>
        <UpgradeDialog
          open={isDialogOpen}
          onClose={() => setIsDialogOpen(false)}
          plan={dialogPlan}
          period={dialogCase.period}
          change={dialogChange}
          startsOn={previewStartsOn}
          renewsOn={previewRenewsOn[dialogCase.period]}
          productsUsed={productsUsed}
          confirmedReference={confirmedReference}
          onConfirm={confirmPreview}
        />
      </PreviewSection>

      <PreviewSection
        title="13.11 BillingHistoryRow"
        description="The date, the amount and what it paid for, the reference and the status. One of each status."
      >
        <div className={`${dashboardBackground} overflow-hidden`}>
          <table className="block w-full overflow-hidden rounded-xl border border-border bg-surface text-left sm:table">
            <tbody className="block sm:table-row-group">
              <BillingHistoryRow record={sampleBillingHistory[0]!} />
              <BillingHistoryRow record={sampleBillingHistory[3]!} />
              <BillingHistoryRow record={refundedRecord} />
            </tbody>
          </table>
        </div>
      </PreviewSection>

      <PreviewSection
        title="13.12 BillingHistoryTable"
        description="A white bordered table from 640px; small cards on phones. Narrow the window to see it change. With no payments, one grey line."
      >
        <div className={dashboardBackground}>
          <BillingHistoryTable records={sampleBillingHistory} />
        </div>
        <div className={dashboardBackground}>
          <BillingHistoryTable records={[]} />
        </div>
      </PreviewSection>

      <PreviewSection
        title="The Subscription page"
        description="The real page: change plan there, and the plan, usage and billing history update until the page is reloaded."
      >
        <ButtonLink href={`${business.dashboardPath}/subscription`} variant="outline" className="mt-6">
          Open the Subscription page
        </ButtonLink>
      </PreviewSection>
    </>
  );
}
