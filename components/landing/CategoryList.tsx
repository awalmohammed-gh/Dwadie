import { CategoryCard } from "@/components/landing/CategoryCard";
import type { Category } from "@/lib/types";

// Server Component (CLT3): no state or browser code. Scrolling and snapping
// are plain CSS.
// The row of category cards on the landing page. It only lays out the
// approved CategoryCard (3.14), unchanged, once per category (CL1). The
// "Discover by category" heading above it comes from SectionHeading (3.33).

type CategoryListProps = {
  /** The cards to show, in order, e.g. `sampleCategories` from lib/categories.ts. */
  categories: Category[];
  /** For layout only (outer spacing), e.g. from the landing page (3.33). */
  className?: string;
};

// ── Styles (CLT5) ────────────────────────────────────────────
//   flex          → one row at every width (CL2). Cards start at the left,
//                   so when they all fit they line up with the page text
//   gap-4         → 16px between cards
//   xl:gap-6      → 24px from 1280px, where all 8 sample cards fit (CL3).
//                   Below that, 16px lets a slice of the next card show,
//                   as a hint that the row scrolls
const rowStyles = "flex gap-4 xl:gap-6";

//   overflow-x-auto         → scrolls sideways inside itself when the cards
//                             don't fit, so the page never does (CL2)
//   snap-x snap-proximity   → when scrolling stops near a card's edge, the
//                             row settles on it. "Proximity" only snaps when
//                             close, so mice and trackpads don't fight it (CL4)
//   [scrollbar-width:thin]  → a thin scrollbar that mouse users can see and
//                             drag. Phones show their own only while scrolling
const scrollStyles =
  "overflow-x-auto snap-x snap-proximity [scrollbar-width:thin]";

// Edge to edge (CL5, CLT6): the negative margins pull the row out over
// PageContainer's side padding, so cards slide off the screen edge. The
// matching padding puts the first card back in line with the page text, and
// the scroll padding keeps it there when snapping.
// These values must match PageContainer (16px, 24px from 640px, 32px from
// 1024px), so CategoryList must be placed directly inside PageContainer.
// If PageContainer's padding changes, change these too.
const edgeToEdgeStyles =
  "-mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8 " +
  "scroll-px-4 sm:scroll-px-6 lg:scroll-px-8";

//   py-1  → 4px above and below. A scrolling box cuts off anything outside
//           it, and a card's focus outline sits 4px outside the card
//           (2px gap + 2px line), so this keeps it fully visible (CL4)
const focusRoomStyles = "py-1";

//   shrink-0    → cards never squeeze narrower than their approved size
//   snap-start  → each card's left edge is a place the row can settle
const itemStyles = "shrink-0 snap-start";

export function CategoryList({ categories, className }: CategoryListProps) {
  const listClasses = [
    rowStyles,
    scrollStyles,
    edgeToEdgeStyles,
    focusRoomStyles,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  // role="list" (CLT4): the page's base styles remove list bullets, and
  // Safari's screen reader then stops announcing such a list as a list.
  // Saying so keeps "list, 8 items".
  // Each category has its own address, so `href` is a stable, unique key.
  return (
    <ul role="list" className={listClasses}>
      {categories.map((category) => (
        <li key={category.href} className={itemStyles}>
          <CategoryCard
            name={category.name}
            href={category.href}
            imageSrc={category.imageSrc}
          />
        </li>
      ))}
    </ul>
  );
}
