import type { ReactNode } from "react";
import { Check } from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { sampleStore } from "@/lib/sample-store";
import { PillarDashboardMockup } from "./PillarDashboardMockup";
import { PillarStorefrontMockup } from "./PillarStorefrontMockup";

// Landing page section 2 (3.38, redesigned in 3.49): "Two Core Pillars of
// Dwadie". Two cards, the storefront and the seller dashboard, stacked and
// then side by side from 1280px. Both cards have the same layout (PLR2):
// title, one line of description, three points with green ticks, and the
// drawing along the bottom edge. Server Component. The drawings live in
// PillarStorefrontMockup.tsx and PillarDashboardMockup.tsx.
//
// Placeholder copy (PLT5, PLR5, R9): every point below describes a feature
// that isn't built yet. They stay until the project owner confirms them (see
// R9 in DEVELOPMENT_PROGRESS.md).

// The storefront card's text (PLR3, PLR4).
const storefrontDescription = "A shop of your own that customers open from one link.";
const storefrontPoints = [
  "Brand your store with your logo & colors",
  `Custom link ${sampleStore.link}`,
  "Easy Add to Cart and instant checkout",
];

// The dashboard card's text (PLR3, PLR4).
const dashboardDescription = "Everything you need to run your store, in one place.";
const dashboardPoints = [
  "Manage products & inventory instantly from your phone or PC",
  "Receive automated order summaries on WhatsApp",
  "Track store views and WhatsApp clicks",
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

// The two cards: stacked, then side by side from 1280px (PLR1), where each
// card is about 596px wide. Below that the side by side cards were too
// narrow at 1024px: the title broke and the drawing's labels wrapped.
// Side by side, the cards stretch to the same height.
const cardsGridStyles = "mt-9 grid grid-cols-1 gap-6 xl:grid-cols-2";

// One card: white, thin border, 16px corners. A column, so the drawing can
// be pushed to the bottom edge. 24px padding on the top and sides, 32px from
// 640px; none at the bottom, where the drawing is cut off.
const cardStyles =
  "flex flex-col overflow-hidden rounded-2xl border border-border bg-surface " +
  "px-6 pt-6 sm:px-8 sm:pt-8";

// The card's text: title, one line of description in grey (5.57:1 on white).
const cardTitleStyles = "font-heading text-lg font-bold text-foreground";
const cardDescriptionStyles = "mt-1 text-sm text-muted-foreground";

// The points: 14px, a green tick beside each, like the Pricing cards (PLR6).
const pointListStyles = "mt-4 space-y-2.5 text-sm text-foreground/85";
const pointItemStyles = "flex items-start gap-2.5";
const tickStyles = "mt-0.5 size-4 shrink-0 text-primary";

// The drawing's area: mt-auto pushes it to the bottom edge, so both drawings
// sit on the bottom when the cards are side by side; 28px above it.
const drawingAreaStyles = "mt-auto pt-7";
// The phone drawing is centred and 196px wide; the dashboard drawing uses
// the full width.
const phoneAreaStyles = "flex justify-center";
const phoneWidth = "w-[196px]";

// ── Helper (used only in this file) ──────────────────────────

type PillarCardProps = {
  /** The card's title, starting with its number, e.g. "1. Your Beautiful Storefront". */
  title: string;
  description: string;
  points: string[];
  /** The drawing, shown along the card's bottom edge. */
  drawing: ReactNode;
};

// One pillar card. Both cards use it, so their layout always matches (PLR2).
function PillarCard({ title, description, points, drawing }: PillarCardProps) {
  return (
    <div className={cardStyles}>
      <h3 className={cardTitleStyles}>{title}</h3>
      <p className={cardDescriptionStyles}>{description}</p>

      {/* role="list" keeps the list a list for Safari's screen reader,
          which drops it when the bullets are removed. */}
      <ul role="list" className={pointListStyles}>
        {points.map((point) => (
          <li key={point} className={pointItemStyles}>
            <Check aria-hidden="true" className={tickStyles} />
            <span>{point}</span>
          </li>
        ))}
      </ul>

      <div className={drawingAreaStyles}>{drawing}</div>
    </div>
  );
}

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
          <PillarCard
            title="1. Your Beautiful Storefront"
            description={storefrontDescription}
            points={storefrontPoints}
            drawing={
              <div className={phoneAreaStyles}>
                <PillarStorefrontMockup className={phoneWidth} />
              </div>
            }
          />

          <PillarCard
            title="2. Your All-in-One Seller Dashboard"
            description={dashboardDescription}
            points={dashboardPoints}
            drawing={<PillarDashboardMockup />}
          />
        </div>
      </PageContainer>
    </section>
  );
}
