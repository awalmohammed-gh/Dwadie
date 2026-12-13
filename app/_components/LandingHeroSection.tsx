import { Star } from "lucide-react";
import { HeroActions } from "@/components/landing/HeroActions";
import { PageContainer } from "@/components/layout/PageContainer";
import { HeroProductMockup } from "./HeroProductMockup";

// The homepage hero (3.37). Server Component.
// Text on the left (badge, heading, description, the two buttons), the
// product drawing on the right. Stacked on phones, text first.
//
// The buttons are the approved HeroActions (3.11, HRT1): "Start selling" and
// "Explore businesses", with their labels and addresses from lib/navigation.ts.
//
// PLACEHOLDER COPY: the badge, heading and description include claims still
// to be confirmed by the project owner (R9): "5 minutes", "No coding needed",
// "African small businesses" and "zero transaction fees".

// ── Styles ───────────────────────────────────────────────────

// The band: a soft diagonal gradient from the cream page background, through
// white, to pale green on the right (3.34). overflow-hidden keeps the drawing's
// overhanging parts inside. A faint line along the bottom. Padding: 44px top
// and bottom on phones, 56px from 640px, 72px from 1024px.
const sectionStyles =
  "relative overflow-hidden border-b border-border/60 " +
  "bg-linear-108 from-background via-surface via-46% to-primary-soft " +
  "py-11 sm:py-14 lg:py-18";

// One column on phones; from 1024px, 12 columns: text 5, drawing 7.
// 40px between the text and the drawing, both vertically centred.
const gridStyles = "grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10";
const textColumnStyles = "lg:col-span-5";
const visualColumnStyles = "lg:col-span-7";

// The pill above the heading: white (slightly see-through), thin border,
// small shadow, a star and 12px text. max-w-full: never wider than the column.
const badgeStyles =
  "inline-flex max-w-full items-center gap-1.5 rounded-full border border-border " +
  "bg-surface/90 px-3.5 py-1.5 text-xs font-medium text-foreground shadow-2xs";
// Lime star with a green outline (3.34).
const badgeStarStyles = "size-3.5 shrink-0 fill-accent text-primary";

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
          <div className={textColumnStyles}>
            {/* A paragraph, not a heading, like the approved HeroBadge (3.8). */}
            <p className={badgeStyles}>
              <Star aria-hidden="true" className={badgeStarStyles} />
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

          <div className={visualColumnStyles}>
            <HeroProductMockup />
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
