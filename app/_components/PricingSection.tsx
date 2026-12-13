import { Check } from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { samplePricingPlans } from "@/lib/pricing";
import type { ButtonLinkVariant, PricingPlan } from "@/lib/types";

// Landing page section 5 (3.41): "Transparent Pricing", with one sentence
// under it (3.52). Three plan cards, stacked on phones and side by side from
// 768px; the recommended plan has a dark green outline and a "Recommended"
// pill. Server Component.
//
// Placeholder copy (PRF1, R9): "No transaction fees on any plan" repeats the
// hero's "zero transaction fees" and stays until the project owner confirms it.
//
// MOCK PRICING: the plans come from samplePricingPlans in lib/pricing.ts
// (R5, PFT2). They are invented examples, not Dwadie's real prices; the
// project owner replaces them there before launch.

// ── Styles ───────────────────────────────────────────────────

// The section: no background of its own (the page gradient shows through).
// id="pricing" is the "Pricing" link's target; scroll-mt-20 stops the sticky
// header covering the heading.
const sectionStyles = "scroll-mt-20 pt-14 sm:pt-18";

const headerStyles = "text-center";
const headingStyles =
  "font-heading text-2xl font-extrabold tracking-[-0.02em] text-foreground sm:text-[1.85rem]";
// The sentence under the heading, grey, like the other sections (3.52, PRF1).
const subheadingStyles = "mt-1.5 text-balance text-sm text-muted-foreground sm:text-base";

// The cards: stacked, then three columns from 768px. The cards in a row
// stretch to the same height.
const cardsGridStyles = "mt-8 grid grid-cols-1 gap-6 md:grid-cols-3";

// Every card: a column, 16px corners. relative lets the pill sit on its top
// edge. Padding:
//   phones          → 24px
//   640px to 767px  → 28px (one card per row, plenty of room)
//   768px to 1023px → 20px (three narrow cards, so the text gets more room, PRF4)
//   from 1024px     → 28px
const cardBaseStyles = "relative flex flex-col rounded-2xl p-6 sm:p-7 md:p-5 lg:p-7";
// The recommended card: 2px dark green outline, white, a bit more shadow.
// White, not pale green, since pale green is now the page itself (3.48,
// PBG3); the outline, the pill and the solid button still single it out.
const recommendedCardStyles = `${cardBaseStyles} border-2 border-primary bg-surface shadow-xs`;
// The other cards: thin grey border, white, tiny shadow.
const plainCardStyles = `${cardBaseStyles} border border-border bg-surface shadow-2xs`;

// The "Recommended" pill: dark green, white text, half above the card's top
// edge, near the right corner (PFT3).
const badgeStyles =
  "absolute -top-3 right-5 rounded-full bg-primary px-3 py-0.5 text-[11px] font-bold " +
  "text-surface shadow-2xs";

// Name, then the price with its period, then the one-line description.
const planNameStyles = "font-heading text-base font-bold text-foreground";
const priceRowStyles = "mt-2 flex flex-wrap items-baseline gap-1.5";
const priceStyles = "font-heading text-3xl font-extrabold leading-none text-foreground";
// Grey on the white cards: 5.57:1.
const periodStyles = "text-sm text-muted-foreground";
// text-balance: when the description or a feature has to wrap (in the narrow
// cards at tablet width), the lines come out even and no single word is left
// alone (PRF4).
const descriptionStyles = "mt-1 text-balance text-xs text-muted-foreground";

// The features: a green tick beside each. flex-1 takes the spare height, so
// the buttons line up at the bottom of every card.
const featureListStyles = "mt-5 flex-1 space-y-2.5 text-balance text-sm text-foreground/90";
const featureItemStyles = "flex items-start gap-2.5";
const tickStyles = "mt-0.5 size-4 shrink-0 text-primary";

// The button: the approved ButtonLink (48px tall), full width (PFT4).
const actionAreaStyles = "mt-6 pt-1";
const actionWidth = "w-full";

// ── Helper (used only in this file) ──────────────────────────

type PlanCardProps = {
  plan: PricingPlan;
};

// One plan. The recommended one gets the green outline, the pill and the
// solid button; the others get the thin grey border and the outline button.
function PlanCard({ plan }: PlanCardProps) {
  let cardStyles = plainCardStyles;
  let buttonVariant: ButtonLinkVariant = "outline";
  if (plan.recommended) {
    cardStyles = recommendedCardStyles;
    buttonVariant = "primary";
  }

  return (
    <article className={cardStyles}>
      {plan.recommended && <span className={badgeStyles}>Recommended</span>}

      <div>
        <h3 className={planNameStyles}>{plan.name}</h3>
        <p className={priceRowStyles}>
          <span className={priceStyles}>{plan.price}</span>
          <span className={periodStyles}>{plan.period}</span>
        </p>
        <p className={descriptionStyles}>{plan.description}</p>
      </div>

      {/* role="list" keeps the list for Safari's screen reader, which drops
          it from lists styled without bullets. */}
      <ul role="list" className={featureListStyles}>
        {plan.features.map((feature) => (
          <li key={feature} className={featureItemStyles}>
            <Check aria-hidden="true" className={tickStyles} />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <div className={actionAreaStyles}>
        <ButtonLink href={plan.actionHref} variant={buttonVariant} className={actionWidth}>
          {plan.actionLabel}
        </ButtonLink>
      </div>
    </article>
  );
}

export function PricingSection() {
  return (
    <section id="pricing" aria-labelledby="pricing-heading" className={sectionStyles}>
      <PageContainer>
        <div className={headerStyles}>
          <h2 id="pricing-heading" className={headingStyles}>
            Transparent Pricing
          </h2>
          <p className={subheadingStyles}>
            Start free and upgrade as your store grows. No transaction fees on any plan.
          </p>
        </div>

        <div className={cardsGridStyles}>
          {samplePricingPlans.map((plan) => (
            <PlanCard key={plan.name} plan={plan} />
          ))}
        </div>
      </PageContainer>
    </section>
  );
}
