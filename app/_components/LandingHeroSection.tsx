import { Zap } from "lucide-react";
import { HeroActions } from "@/components/landing/HeroActions";
import { PageContainer } from "@/components/layout/PageContainer";
import { HeroProductMockup } from "./HeroProductMockup";

// The homepage hero (3.37). Server Component.
// The text (badge, heading, description, the two buttons) and the product
// drawing: side by side from 1280px, text on the left; below that, stacked,
// text first (3.46, HFT2).
//
// The buttons are the approved HeroActions (3.11, HRT1): "Start selling" and
// "Explore businesses", with their labels and addresses from lib/navigation.ts.
//
// PLACEHOLDER COPY: the badge, heading and description include claims still
// to be confirmed by the project owner (R9): "5 minutes", "No coding needed",
// "African small businesses" and "zero transaction fees".

// ── Styles ───────────────────────────────────────────────────

// The section: no background or line of its own, so the page's one gradient
// runs through it (3.48, PBG2). overflow-hidden keeps the drawing's
// overhanging parts inside. Padding: 44px top and bottom on phones, 56px
// from 640px, 72px from 1024px.
const sectionStyles = "relative overflow-hidden py-11 sm:py-14 lg:py-18";

// Text above the drawing up to 1279px; from 1280px side by side in two equal
// halves (HFT2). A half is 588px there, wide enough for the heading's longest
// line (about 564px), so it stays on its 3 lines. 40px between the text and
// the drawing, both vertically centred.
const gridStyles = "grid grid-cols-1 items-center gap-10 xl:grid-cols-2";

// The pill above the heading: white (slightly see-through), thin border,
// small shadow, the lightning circle and 12px text. max-w-full: never wider
// than the column. The circle sits 4px from the left edge (pl-1) and the
// padding above and below is 4px (py-1), so the pill stays 28px tall.
const badgeStyles =
  "inline-flex max-w-full items-center gap-2 rounded-full border border-border " +
  "bg-surface/90 py-1 pr-3.5 pl-1 text-xs font-medium text-foreground shadow-2xs";
// The lightning bolt says "fast" (3.47, BGI1): a 20px lime circle with a
// 12px filled dark green bolt in it (9.45:1). Decorative, so hidden from
// screen readers (BGI2).
const badgeIconCircleStyles =
  "flex size-5 shrink-0 items-center justify-center rounded-full bg-accent text-primary";
const badgeIconStyles = "size-3 fill-current";

// The heading: extra bold, tight letter spacing, three lines.
// About 34px on phones, 42px from 640px, 46px from 1024px.
const headingStyles =
  "mt-5 font-heading font-extrabold leading-[1.1] tracking-[-0.025em] text-foreground " +
  "text-[2.15rem] sm:text-[2.65rem] lg:text-[2.85rem]";
// Each sentence on its own line.
const headingLineStyles = "block";

// The description: muted, relaxed line height, at most 576px wide.
// About 15px on phones, 16px from 640px.
const descriptionStyles =
  "mt-4 max-w-xl leading-relaxed text-muted-foreground text-[0.95rem] sm:text-base";

// Space above the buttons.
const actionsSpacing = "mt-7";

export function LandingHeroSection() {
  return (
    <section className={sectionStyles}>
      <PageContainer>
        <div className={gridStyles}>
          <div>
            {/* A paragraph, not a heading, like the approved HeroBadge (3.8). */}
            <p className={badgeStyles}>
              <span aria-hidden="true" className={badgeIconCircleStyles}>
                <Zap className={badgeIconStyles} />
              </span>
              <span>Create your store in 5 minutes · No coding needed</span>
            </p>

            <h1 className={headingStyles}>
              <span className={headingLineStyles}>Create your online store.</span>
              <span className={headingLineStyles}>Manage it easily.</span>
              <span className={headingLineStyles}>Sell directly on WhatsApp.</span>
            </h1>

            <p className={descriptionStyles}>
              Dwadie gives African small businesses a fully-branded storefront
              and an all-in-one dashboard to manage products, track views, and
              receive direct WhatsApp orders, with zero transaction fees.
            </p>

            <HeroActions className={actionsSpacing} />
          </div>

          <div>
            <HeroProductMockup />
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
