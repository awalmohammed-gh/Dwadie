"use client";

import { useId } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { UsageProgressBar } from "@/components/dashboard/UsageProgressBar";
import {
  useDashboardHref,
  useVendorDashboard,
} from "@/components/dashboard/VendorDashboardProvider";
import { useLiveProductCount } from "@/components/products/useVendorProducts";
import { findPlan, formatLongDate } from "@/lib/subscription";

// "Subscription" on the overview (7.23): the vendor's plan, whether it's
// active, when it renews, and how many products it still allows.
//
// Client Component: the open shop's plan reaches it through React context.
//
// Built on the approved UsageProgressBar (7.22). The status pill is drawn
// here, not with the approved Badge, so it can use this design's lime green.

// ── Styles ───────────────────────────────────────────────────

// The same white card as the others.
const cardStyles = "rounded-xl border border-border bg-surface p-5";

const titleStyles = "font-heading text-base font-bold text-foreground";

// Plan name and status pill on one line.
const planRow = "mt-2.5 flex flex-wrap items-center gap-2";
const planNameStyles = "font-heading text-[1.05rem] font-bold text-foreground";

// "Active": dark green text (#235C14) on a light lime pill (#DAF0C0).
const statusPillStyles =
  "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold";
const activeColours = "bg-[#daf0c0] text-[#235c14]";
const endedColours = "bg-error-soft text-error-hover";

// 12px grey renewal date.
const renewalStyles = "mt-1 text-xs text-muted-foreground";

// 16px above the usage bar.
const usageSpacing = "mt-4";

// A text link with an arrow, underlined on hover.
const manageLinkStyles =
  "mt-4 inline-flex items-center gap-1.5 rounded-xs text-[13.5px] font-semibold text-primary " +
  "underline-offset-4 hover:underline";

export function SubscriptionStatusCard() {
  // A unique id, so the heading can name the section even if the card
  // appears twice on one page (as on the components page).
  const headingId = useId();

  const { subscription } = useVendorDashboard();
  const productsUsed = useLiveProductCount();
  const dashboardHref = useDashboardHref();
  const plan = findPlan(subscription.planId);
  const { status, renewsOn } = subscription;
  const hasEnded = status === "Expired";

  return (
    <section aria-labelledby={headingId} className={cardStyles}>
      <h2 id={headingId} className={titleStyles}>
        Subscription
      </h2>

      <div className={planRow}>
        <p className={planNameStyles}>{plan.name} plan</p>
        <span className={`${statusPillStyles} ${hasEnded ? endedColours : activeColours}`}>
          {status}
        </span>
      </div>

      {/* The free plan has no date: it simply carries on. */}
      <p className={renewalStyles}>
        {renewsOn === null ? (
          "Free, with no end date"
        ) : (
          <>
            {hasEnded ? "Ended on" : "Renews on"}{" "}
            <time dateTime={renewsOn}>{formatLongDate(renewsOn)}</time>
          </>
        )}
      </p>

      <div className={usageSpacing}>
        {plan.productLimit !== null && (
          <UsageProgressBar
            label="Products"
            used={productsUsed}
            limit={plan.productLimit}
            unit="products"
          />
        )}
        {/* No bar without a limit: there is nothing to fill. */}
        {plan.productLimit === null && (
          <p className={renewalStyles}>{productsUsed} {productsUsed === 1 ? "product" : "products"}, no limit</p>
        )}
      </div>

      <Link href={dashboardHref("/subscription")} className={manageLinkStyles}>
        Manage subscription
        <ArrowRight aria-hidden="true" className="size-3.5" />
      </Link>
    </section>
  );
}
