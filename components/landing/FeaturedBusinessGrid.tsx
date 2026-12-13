import { BusinessCard } from "@/components/landing/BusinessCard";
import type { Business } from "@/lib/types";

// Server Component (FBT1): no state or browser code. The columns are plain CSS.
// The grid of featured businesses on the landing page. It only lays out the
// approved BusinessCard (3.16), unchanged, once per business (FB1). The
// section heading above it comes from SectionHeading (3.33).

type FeaturedBusinessGridProps = {
  /** The cards to show, in order, e.g. `sampleBusinesses` from lib/businesses.ts. */
  businesses: Business[];
  /** For layout only (outer spacing), e.g. from the landing page (3.33). */
  className?: string;
};

// ── Styles (FBT3) ────────────────────────────────────────────
//   grid grid-cols-1 → phones: one column, cards stacked (FB2). Tailwind's
//                      columns are minmax(0, 1fr), so a long name can never
//                      make a column wider than the screen
//   gap-5            → 20px between cards, across and down
//   sm:grid-cols-2   → from 640px: 2 equal columns
//   lg:grid-cols-4   → from 1024px: 4 equal columns (289px each from 1280px,
//                      inside PageContainer)
// Keep in step with `businessCoverSizes` in BusinessCard.tsx, which tells the
// browser these same column widths. If one changes, change the other.
const gridStyles = "grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4";

export function FeaturedBusinessGrid({
  businesses,
  className,
}: FeaturedBusinessGridProps) {
  const gridClasses = [gridStyles, className].filter(Boolean).join(" ");

  // role="list" (FBT2): the page's base styles remove list bullets, and
  // Safari's screen reader then stops announcing such a list as a list.
  // Saying so keeps "list, 4 items".
  // .map() turns each business into one <li> holding one card, in data order.
  // Each business has its own store address, so `href` is a stable, unique key.
  // The <li> needs no classes: a grid cell stretches to its row's height, and
  // the card's h-full fills it, so the "Visit store" buttons line up.
  return (
    <ul role="list" className={gridClasses}>
      {businesses.map((business) => (
        <li key={business.href}>
          <BusinessCard business={business} />
        </li>
      ))}
    </ul>
  );
}
