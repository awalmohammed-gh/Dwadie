import { PlanFeatureItem } from "@/components/subscription/PlanFeatureItem";
import { Button } from "@/components/ui/Button";
import {
  isFreePlan,
  planPrice,
  priceSuffix,
  yearlySaving,
  type BillingPeriod,
  type PlanChange,
  type SubscriptionPlan,
} from "@/lib/subscription";
import { formatCedis } from "@/lib/format-price";

// One plan to compare (13.8): the approved pricing card's look (3.22),
// with the name, description, price, features (13.7) and a full width
// button, made for a vendor who already has a plan:
//
// - the price follows the billing period switch (13.6), with the yearly
//   saving under it;
// - the current plan has the green outline and a "Your plan" tag where the
//   pricing card shows "Recommended", and its button is off;
// - the other plans' buttons say what would happen ("Upgrade to
//   Business", "Switch to Starter") and open the confirmation (13.10).
//
// Server Component: no state.

type PlanComparisonCardProps = {
  plan: SubscriptionPlan;
  /** The billing period the prices are shown for. */
  period: BillingPeriod;
  /** What choosing this card would do. */
  change: PlanChange;
  /** The button's words, e.g. "Upgrade to Business". */
  actionLabel: string;
  onChoose: () => void;
  /** For layout only. */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// The pricing card's shape (3.22): 16px corners, a light edge, white,
// 28px inside, and three grid rows (top, features, button) that line up
// with the neighbouring cards' rows inside the grid (13.9).
const cardStyles =
  "relative row-span-3 grid grid-rows-subgrid gap-y-0 " +
  "rounded-2xl border border-border bg-surface p-7";

// The current plan: the pricing card's green outline, 2px without moving
// anything.
const currentCardStyles = "border-primary ring-1 ring-primary";

// "Your plan" on the card's top edge, where the pricing card puts
// "Recommended": the same lime pill (9.45 to 1).
const tagStyles =
  "absolute top-0 left-1/2 inline-flex h-6 -translate-x-1/2 -translate-y-1/2 items-center " +
  "whitespace-nowrap rounded-full bg-accent px-3 text-xs font-semibold text-primary " +
  "outline outline-transparent";

// Name 20px, description 14px grey, as on the pricing card.
const nameStyles = "font-heading text-xl font-semibold text-foreground";
const descriptionStyles = "mt-1 text-sm text-muted-foreground";

// The price: 36px bold (a little smaller than the landing page's 40px, as
// the cards sit in a dashboard), with the period beside it.
const priceRowStyles = "mt-6 flex flex-wrap items-baseline gap-x-1.5";
const priceStyles = "font-heading text-4xl font-bold leading-none text-foreground";
const periodStyles = "text-sm text-muted-foreground";

// The yearly saving: 13px green under the price. Room is kept when there
// is none, so the cards' prices stay level.
const savingStyles = "mt-2 min-h-5 text-[13px] font-medium text-success";

// 24px under the price, 12px between the features.
const featureListStyles = "mt-6 space-y-3";

// 32px above the button, which sits at the bottom of its row.
const actionStyles = "mt-8 self-end";
const buttonWidth = "w-full";

/** e.g. "Save GH₵98.00 a year", or "" when there is nothing to say. */
function savingText(plan: SubscriptionPlan, period: BillingPeriod): string {
  if (period !== "yearly" || isFreePlan(plan)) {
    return "";
  }
  return `Save ${formatCedis(yearlySaving(plan))} a year`;
}

export function PlanComparisonCard({
  plan,
  period,
  change,
  actionLabel,
  onChoose,
  className,
}: PlanComparisonCardProps) {
  const isCurrent = change === "current";

  const classList = [cardStyles];
  if (isCurrent) {
    classList.push(currentCardStyles);
  }
  if (className !== undefined) {
    classList.push(className);
  }

  // An upgrade gets the solid button; the rest the outline one.
  let buttonVariant: "primary" | "outline" = "outline";
  if (change === "upgrade") {
    buttonVariant = "primary";
  }

  return (
    <article className={classList.join(" ")}>
      {isCurrent && <span className={tagStyles}>Your plan</span>}

      {/* Row 1: name, description and price */}
      <div>
        <h3 className={nameStyles}>{plan.name}</h3>
        <p className={descriptionStyles}>{plan.description}</p>
        <p className={priceRowStyles}>
          <span className={priceStyles}>{formatCedis(planPrice(plan, period))}</span>
          <span className={periodStyles}>{priceSuffix(plan, period)}</span>
        </p>
        <p className={savingStyles}>{savingText(plan, period)}</p>
      </div>

      {/* Row 2: what's included. role list keeps it a list in Safari. */}
      <ul role="list" className={featureListStyles}>
        {plan.features.map((feature) => (
          <PlanFeatureItem key={feature}>{feature}</PlanFeatureItem>
        ))}
      </ul>

      {/* Row 3: the button. Off for the current plan: nothing to change. */}
      <div className={actionStyles}>
        <Button
          variant={buttonVariant}
          onClick={onChoose}
          disabled={isCurrent}
          className={buttonWidth}
        >
          {actionLabel}
        </Button>
      </div>
    </article>
  );
}
