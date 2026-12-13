import { Check } from "lucide-react";
import { RecommendedPlanBadge } from "@/components/landing/RecommendedPlanBadge";
import { ButtonLink } from "@/components/ui/ButtonLink";
import type { PricingPlan } from "@/lib/types";

// Server Component (3.22): no state or browser code.
// One pricing plan: name, description, price, feature list and a full-width
// button. The recommended plan also gets the "Recommended" badge (3.23), a
// green outline and the solid button.

type PricingCardProps = {
  /** Everything the card shows, e.g. one entry of `samplePricingPlans`. */
  plan: PricingPlan;
  /** For layout only (outer spacing), e.g. from the pricing grid (3.24). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// The card. Its three parts (top, features, button) are three grid rows.
//   relative               → the badge is placed against the card
//   row-span-3 grid grid-rows-subgrid
//                          → inside the pricing grid (3.24), the card's three
//                            rows line up with its neighbours' rows, so every
//                            feature list starts at the same height and every
//                            button sits on the same line. Used alone, outside
//                            a grid, these have no effect and the card simply
//                            stacks its parts
//   gap-y-0                → no extra space between the card's own rows (the
//                            parts below set their own spacing)
//   rounded-2xl            → 16px corners
//   border border-border   → 1px #E2E8E3
//   bg-surface             → white
//   p-7                    → 28px padding
const cardStyles =
  "relative row-span-3 grid grid-rows-subgrid gap-y-0 " +
  "rounded-2xl border border-border bg-surface p-7";

// Recommended plan only: a #113F36 outline. The border turns green and a 1px
// ring (drawn outside, taking no space) makes it 2px, so nothing moves.
const recommendedCardStyles = "border-primary ring-1 ring-primary";

// Centred on the card's top edge: half above, half over the 28px top padding,
// so it never covers the plan's text.
const badgePosition = "absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2";

//   font-heading text-xl font-semibold → 20px, weight 600
//   text-foreground                     → #17221E
const nameStyles = "font-heading text-xl font-semibold text-foreground";

//   mt-1 text-sm text-muted-foreground → 4px below, 14px, #64756C
const descriptionStyles = "mt-1 text-sm text-muted-foreground";

//   mt-6 flex flex-wrap items-baseline gap-x-1.5
//        → 24px below; price and period on one line, sitting on the same
//          baseline, and wrapping only if there's no room
const priceRowStyles = "mt-6 flex flex-wrap items-baseline gap-x-1.5";

//   font-heading text-[2.5rem] font-bold → 40px bold (Tailwind has no 40px size)
//   leading-none                         → no extra space above and below
//   text-foreground                      → #17221E
const priceStyles =
  "font-heading text-[2.5rem] font-bold leading-none text-foreground";

// 14px #64756C billing period, e.g. "/ month".
const periodStyles = "text-sm text-muted-foreground";

//   mt-6 space-y-3 → 24px below the price, 12px between features
const featureListStyles = "mt-6 space-y-3";

//   flex items-start gap-2.5 → check beside the text, 10px apart, both at
//                              the top so a two-line feature keeps its check
//                              on the first line
//   text-sm text-foreground  → 14px #17221E
const featureStyles = "flex items-start gap-2.5 text-sm text-foreground";

//   size-5 shrink-0 text-primary → 20px green #113F36 check that never squeezes
const checkStyles = "size-5 shrink-0 text-primary";

// 32px above the button. self-end keeps it at the bottom of its grid row.
const actionStyles = "mt-8 self-end";

// The approved ButtonLink, stretched to the card's full width.
const buttonWidth = "w-full";

export function PricingCard({ plan, className }: PricingCardProps) {
  // The recommended look is added only for `recommended: true`.
  const classList = [cardStyles];
  if (plan.recommended === true) {
    classList.push(recommendedCardStyles);
  }
  if (className) {
    classList.push(className);
  }
  const cardClasses = classList.join(" ");

  // Solid green button for the recommended plan, outline for the others.
  let buttonVariant: "primary" | "outline" = "outline";
  if (plan.recommended === true) {
    buttonVariant = "primary";
  }

  // An <article>: each plan makes sense on its own. Its <h3> plan name sits
  // under the pricing section's <h2>.
  return (
    <article className={cardClasses}>
      {plan.recommended === true && (
        <RecommendedPlanBadge className={badgePosition} />
      )}

      {/* Row 1: name, description and price */}
      <div>
        <h3 className={nameStyles}>{plan.name}</h3>
        <p className={descriptionStyles}>{plan.description}</p>
        <p className={priceRowStyles}>
          <span className={priceStyles}>{plan.price}</span>
          <span className={periodStyles}>{plan.period}</span>
        </p>
      </div>

      {/* Row 2: what's included. role="list" keeps it announced as a list in
          Safari, where removing the bullets would hide that. */}
      <ul role="list" className={featureListStyles}>
        {plan.features.map((feature) => (
          <li key={feature} className={featureStyles}>
            <Check aria-hidden="true" className={checkStyles} />
            {feature}
          </li>
        ))}
      </ul>

      {/* Row 3: the button */}
      <div className={actionStyles}>
        <ButtonLink
          href={plan.actionHref}
          variant={buttonVariant}
          className={buttonWidth}
        >
          {plan.actionLabel}
        </ButtonLink>
      </div>
    </article>
  );
}
