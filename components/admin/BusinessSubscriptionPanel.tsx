import { useId } from "react";
import {
  factList,
  factName,
  factValue,
  panelStyles,
  panelTitle,
} from "@/components/admin/adminPanelStyles";
import { UsageProgressBar } from "@/components/dashboard/UsageProgressBar";
import { Badge } from "@/components/ui/Badge";
import { formatCount } from "@/lib/dashboard";
import {
  daysBetween,
  periodLabel,
  planName,
  subscriptionStatus,
  subscriptionStatusDetails,
  adminToday,
  type AdminBusinessSubscription,
} from "@/lib/admin";
import { findPlan, formatLongDate, priceText } from "@/lib/subscription";

// A business's subscription on its admin page (15.15): the plan and
// price, the billing period, when it started and runs out, its status,
// and how much of the plan's product limit the store uses.
// Server Component: no state.

type BusinessSubscriptionPanelProps = {
  subscription: AdminBusinessSubscription;
  productCount: number;
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// The heading on the left, the status badge on the right.
const headingRow = "flex flex-wrap items-center justify-between gap-3";

// The usage bar under the facts, with a light line above.
const usageArea = "mt-6 border-t border-border pt-6";

// Unlimited plans: one line instead of a bar.
const unlimitedText = "text-sm text-foreground";

/** "Runs out in 3 days", "Ran out 12 days ago" or "" for the free plan. */
function timeLeftText(expiresOn: string | null): string {
  if (expiresOn === null) {
    return "";
  }
  const daysLeft = daysBetween(adminToday, expiresOn);
  if (daysLeft === 0) {
    return "Runs out today";
  }
  if (daysLeft === 1) {
    return "Runs out tomorrow";
  }
  if (daysLeft > 1) {
    return `Runs out in ${daysLeft} days`;
  }
  if (daysLeft === -1) {
    return "Ran out yesterday";
  }
  return `Ran out ${-daysLeft} days ago`;
}

export function BusinessSubscriptionPanel({
  subscription,
  productCount,
  className,
}: BusinessSubscriptionPanelProps) {
  const headingId = useId();
  const classes = [panelStyles, className].filter(Boolean).join(" ");

  const plan = findPlan(subscription.planId);
  const status = subscriptionStatusDetails[subscriptionStatus(subscription.expiresOn)];

  let expiryText = "No end date (free plan)";
  if (subscription.expiresOn !== null) {
    expiryText = formatLongDate(subscription.expiresOn);
  }

  return (
    <section aria-labelledby={headingId} className={classes}>
      <div className={headingRow}>
        <h2 id={headingId} className={panelTitle}>
          Subscription
        </h2>
        <Badge variant={status.badge}>{status.label}</Badge>
      </div>

      <dl className={factList}>
        <div>
          <dt className={factName}>Plan</dt>
          <dd className={factValue}>{planName(subscription.planId)}</dd>
        </div>
        <div>
          <dt className={factName}>Price</dt>
          <dd className={factValue}>{priceText(plan, subscription.period)}</dd>
        </div>
        <div>
          <dt className={factName}>Billing period</dt>
          <dd className={factValue}>{periodLabel(subscription.period)}</dd>
        </div>
        <div>
          <dt className={factName}>Started</dt>
          <dd className={factValue}>
            <time dateTime={subscription.startedOn}>{formatLongDate(subscription.startedOn)}</time>
          </dd>
        </div>
        <div className="sm:col-span-2">
          <dt className={factName}>Expiry date</dt>
          <dd className={factValue}>
            {subscription.expiresOn !== null && (
              <time dateTime={subscription.expiresOn}>{expiryText}</time>
            )}
            {subscription.expiresOn === null && expiryText}
            {subscription.expiresOn !== null && (
              <span className="block font-normal text-muted-foreground">
                {timeLeftText(subscription.expiresOn)}
              </span>
            )}
          </dd>
        </div>
      </dl>

      <div className={usageArea}>
        {plan.productLimit !== null && (
          <UsageProgressBar
            label="Products"
            used={productCount}
            limit={plan.productLimit}
            unit="products"
          />
        )}
        {plan.productLimit === null && (
          <p className={unlimitedText}>
            {formatCount(productCount)} products, no limit on this plan
          </p>
        )}
      </div>
    </section>
  );
}
