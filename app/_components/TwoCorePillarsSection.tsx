import { PageContainer } from "@/components/layout/PageContainer";
import { sampleStore } from "@/lib/sample-store";
import { PillarDashboardMockup } from "./PillarDashboardMockup";
import { PillarStorefrontMockup } from "./PillarStorefrontMockup";

// Landing page section 2 (3.38): "Two Core Pillars of Dwadie". Two cards side
// by side from 1024px: the storefront (a phone drawing and a feature list) and
// the seller dashboard (a browser-window drawing). A row of three highlights
// sits underneath. Server Component. The drawings live in
// PillarStorefrontMockup.tsx and PillarDashboardMockup.tsx.
//
// Placeholder copy (PLT5, R9): "Easy Add to Cart", "Instant checkout" and the
// three highlights describe features that aren't built yet. They stay until
// the project owner confirms them (see R9 in DEVELOPMENT_PROGRESS.md).

// The storefront's feature list, in order.
const storefrontFeatures = [
  "Branded mobile storefront with banner",
  `Custom link ${sampleStore.link}`,
  "Product catalog",
  "Easy Add to Cart",
  "Instant checkout",
];

// The row of highlights under the two cards.
const bottomHighlights = [
  "Brand your store with your logo & colors",
  "Manage products & inventory instantly from your phone or PC",
  "Receive automated order summaries on WhatsApp",
];

// ── Styles ───────────────────────────────────────────────────

// The section: no background or line of its own, so the page's one gradient
// runs through it (3.48, PBG2). id="features" is the "Features" link's
// target; scroll-mt-20 stops the sticky header covering the heading.
const sectionStyles = "scroll-mt-20 py-14 sm:py-18";

// Heading and subheading, centred.
const headerStyles = "text-center";
const headingStyles =
  "font-heading text-2xl font-extrabold tracking-[-0.02em] text-foreground sm:text-[1.85rem]";
const subheadingStyles = "mt-1.5 text-sm text-muted-foreground sm:text-base";

// The two cards: stacked, then side by side from 1024px.
const cardsGridStyles = "mt-9 grid grid-cols-1 gap-6 lg:grid-cols-2";

// Pillar 1's card: white panel with no bottom padding, so the phone sits on
// the card's bottom edge. White, not cream, so it stands out from the mint
// page (3.48, PBG3).
const storefrontCardStyles =
  "overflow-hidden rounded-2xl border border-border bg-surface px-6 pt-6 pb-0";
// Phone above the text on phones; side by side from 640px, bottoms lined up.
const storefrontLayoutStyles =
  "flex h-full flex-col items-center gap-6 sm:flex-row sm:items-end";
// The phone's width; shrink-0 stops the text squeezing it.
const phoneLayout = "w-[196px] shrink-0";
const storefrontTextStyles = "w-full pb-6 sm:pb-7";

// Pillar 2's card: the same panel, with the window pushed to the bottom edge.
const dashboardCardStyles =
  "flex flex-col justify-end overflow-hidden rounded-2xl border border-border " +
  "bg-surface px-4 pt-5 pb-0 sm:px-5";

// Both pillar titles (PLT1: pillar 2's is visible too, with space before
// the window).
const pillarTitleStyles = "font-heading text-lg font-bold text-foreground";
const dashboardTitleStyles = `${pillarTitleStyles} mb-4`;

// The feature list: small dark dots beside each line.
const featureListStyles = "mt-3 space-y-2 text-[13.5px] leading-snug text-foreground/85";
const featureItemStyles = "flex items-start gap-2";
const featureDotStyles = "mt-1.5 size-1.5 shrink-0 rounded-full bg-foreground/70";

// The highlights row: centred, wraps on narrow screens.
const highlightsStyles =
  "mt-7 flex flex-wrap items-center justify-center gap-x-7 gap-y-2 " +
  "text-xs font-medium text-foreground/85 sm:text-[13px]";
const highlightItemStyles = "flex items-center gap-2";
const highlightDotStyles = "size-1 rounded-full bg-foreground/70";

export function TwoCorePillarsSection() {
  return (
    <section id="features" aria-labelledby="pillars-heading" className={sectionStyles}>
      <PageContainer>
        <div className={headerStyles}>
          <h2 id="pillars-heading" className={headingStyles}>
            Two Core Pillars of Dwadie
          </h2>
          <p className={subheadingStyles}>
            Everything you need to create and manage your store
          </p>
        </div>

        <div className={cardsGridStyles}>
          {/* Pillar 1: the storefront */}
          <div className={storefrontCardStyles}>
            <div className={storefrontLayoutStyles}>
              <PillarStorefrontMockup className={phoneLayout} />

              <div className={storefrontTextStyles}>
                <h3 className={pillarTitleStyles}>1. Your Beautiful Storefront</h3>
                <ul className={featureListStyles}>
                  {storefrontFeatures.map((feature) => (
                    <li key={feature} className={featureItemStyles}>
                      <span aria-hidden="true" className={featureDotStyles} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Pillar 2: the seller dashboard */}
          <div className={dashboardCardStyles}>
            <h3 className={dashboardTitleStyles}>2. Your All-in-One Seller Dashboard</h3>
            <PillarDashboardMockup />
          </div>
        </div>

        <ul className={highlightsStyles}>
          {bottomHighlights.map((highlight) => (
            <li key={highlight} className={highlightItemStyles}>
              <span aria-hidden="true" className={highlightDotStyles} />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      </PageContainer>
    </section>
  );
}
