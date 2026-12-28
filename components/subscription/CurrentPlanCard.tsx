import { useId, type Ref } from "react";
import { CurrentPlanHeading } from "@/components/subscription/CurrentPlanHeading";
import { SubscriptionDateItem } from "@/components/subscription/SubscriptionDateItem";
import { ButtonLink } from "@/components/ui/ButtonLink";
import {
  billingPeriodLabel,
  findPlan,
  isFreePlan,
  priceText,
  productLimitText,
  type CurrentSubscription,
} from "@/lib/subscription";

// The vendor's plan (13.3): the heading with its status (13.1), the price
// and billing, the start and renewal dates (13.2), and "Change plan",
// which goes down to the plans (13.9).
//
// After a plan change, a short green line beside the button says what
// changed (SUB4).
//
// Server Component: no state. The page's assembly keeps the subscription.

type CurrentPlanCardProps = {
  subscription: CurrentSubscription;
  /** Where "Change plan" goes, e.g. "#plans". */
  changePlanHref: string;
  /** The message after a change, "" for none. */
  statusMessage: string;
  /** Lets the page move the keyboard to the message. */
  statusRef?: Ref<HTMLParagraphElement>;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// White panel, light edge, 12px corners, 24px inside, like the settings
// panels (12.4).
const cardStyles = "rounded-xl border border-border bg-surface p-6";

// The price in 18px semibold, then the billing in 14px grey, 16px under
// the heading.
const priceRowStyles = "mt-4 flex flex-wrap items-baseline gap-x-2";
const priceStyles = "font-heading text-lg font-semibold text-foreground";
const billingStyles = "text-sm text-muted-foreground";

// The dates side by side from 640px, 20px under the price, over a light
// line that separates them from it.
const datesStyles =
  "mt-5 grid grid-cols-1 gap-4 border-t border-border pt-5 sm:grid-cols-2";

// "Change plan" 24px under the dates, with the message beside it from
// 640px. The button is full width on phones.
const actionsStyles = "mt-6 flex flex-col gap-3 sm:flex-row sm:items-center";
const buttonWidth = "w-full sm:w-auto";

// The message after a change: 14px green. No focus ring: the keyboard only
// rests on it after a change, and it can't be tabbed to.
const statusStyles = "text-sm font-medium text-success focus:outline-none";

export function CurrentPlanCard({
  subscription,
  changePlanHref,
  statusMessage,
  statusRef,
  className,
}: CurrentPlanCardProps) {
  const headingId = useId();
  const plan = findPlan(subscription.planId);
  const isFree = isFreePlan(plan);

  // e.g. "Billed monthly · Up to 100 products". A free plan isn't billed.
  let billingText = `Billed ${billingPeriodLabel(subscription.period).toLowerCase()} · ${productLimitText(plan)}`;
  if (isFree) {
    billingText = `Free · ${productLimitText(plan)}`;
  }

  const cardClasses = [cardStyles, className].filter(Boolean).join(" ");

  return (
    <section aria-labelledby={headingId} className={cardClasses}>
      <CurrentPlanHeading
        planName={plan.name}
        status={subscription.status}
        headingId={headingId}
      />

      <p className={priceRowStyles}>
        <span className={priceStyles}>{priceText(plan, subscription.period)}</span>
        <span className={billingStyles}>{billingText}</span>
      </p>

      <dl className={datesStyles}>
        <SubscriptionDateItem label="Started on" date={subscription.startedOn} />
        {/* A free plan doesn't renew: it simply carries on. */}
        {!isFree && subscription.renewsOn !== null && (
          <SubscriptionDateItem
            label={subscription.status === "Expired" ? "Ended on" : "Renews on"}
            date={subscription.renewsOn}
          />
        )}
      </dl>

      <div className={actionsStyles}>
        <ButtonLink href={changePlanHref} variant="outline" className={buttonWidth}>
          Change plan
        </ButtonLink>
        {/* role status: screen readers read the message when it appears. */}
        <p ref={statusRef} role="status" tabIndex={-1} className={statusStyles}>
          {statusMessage}
        </p>
      </div>
    </section>
  );
}
