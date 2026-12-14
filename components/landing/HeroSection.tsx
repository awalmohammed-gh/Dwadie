import { HeroActions } from "@/components/landing/HeroActions";
import { HeroBadge } from "@/components/landing/HeroBadge";
import { HeroDescription } from "@/components/landing/HeroDescription";
import { HeroHeading } from "@/components/landing/HeroHeading";
import { HeroVisual } from "@/components/landing/HeroVisual";
import { PageContainer } from "@/components/layout/PageContainer";

// Server Component (HST1): no state or browser code, so it adds no JavaScript.
// The whole hero at the top of the landing page. It only arranges the five
// approved hero parts (3.8 to 3.12) inside PageContainer; it adds nothing new and
// changes none of them (HS1). Spacing is passed in through each part's
// existing `className` prop (HST2).

type HeroSectionProps = {
  /** For layout only (outer spacing), e.g. from the landing page (3.33). */
  className?: string;
};

// ── Styles (HST3) ────────────────────────────────────────────
//   bg-background  → #F7F8F2 across the full screen width (HS2). Set here
//                    even though the page has the same colour, so the hero
//                    keeps it wherever it's placed
//   py-10          → phones: 40px top and bottom padding (HS3)
//   md:py-16       → from 768px: 64px
//   lg:py-20       → from 1024px: 80px, the low end of the brief's 80 to 96px,
//                    so the hero fits on a typical laptop screen
const sectionStyles = "bg-background py-10 md:py-16 lg:py-20";

//   grid grid-cols-1  → below 1024px: one column, text above the picture.
//                       A one-column grid rather than a plain stack (HST4):
//                       Tailwind's grid columns are minmax(0, 1fr), so long
//                       text or the picture can never make a column wider
//                       than the screen
//   gap-10            → 40px between the text and the picture when stacked
//   lg:grid-cols-2    → from 1024px: two equal columns (584px each at 1280px
//                       and wider, which HeroVisual's `sizes` already expects)
//   lg:gap-12         → 48px between the two columns
//   lg:items-center   → from 1024px: text and picture centred against each
//                       other. Below that, each part simply fills its row
const gridStyles =
  "grid grid-cols-1 gap-10 " +
  "lg:grid-cols-2 lg:gap-12 lg:items-center";

// Space between the parts of the text column, the same at every width (HS4).
const spaceAboveHeading = "mt-5"; //     badge → heading: 20px
const spaceAboveDescription = "mt-5"; // heading → description: 20px
const spaceAboveActions = "mt-8"; //     description → buttons: 32px, a
//                                       bigger gap between reading and doing

export function HeroSection({ className }: HeroSectionProps) {
  const sectionClasses = [sectionStyles, className].filter(Boolean).join(" ");

  // A <section> (HS6). The text column comes before the picture in the code,
  // so the reading and Tab order match what's on screen at every width.
  // Nothing is reordered with CSS. Everything is left-aligned (HS5).
  return (
    <section className={sectionClasses}>
      <PageContainer>
        <div className={gridStyles}>
          {/* Text column */}
          <div>
            <HeroBadge />
            <HeroHeading className={spaceAboveHeading} />
            <HeroDescription className={spaceAboveDescription} />
            <HeroActions className={spaceAboveActions} />
          </div>

          {/* Picture column */}
          <HeroVisual />
        </div>
      </PageContainer>
    </section>
  );
}
