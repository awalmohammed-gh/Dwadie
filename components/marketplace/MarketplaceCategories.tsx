"use client";

// The row of category pills under the marketplace header (4.8): "All", then
// each category. Choosing one selects it; the row scrolls sideways when the
// pills don't fit.
//
// It only lays out the approved CategoryPill (4.7), unchanged, once per
// category. The scrolling follows the approved homepage CategoryList (3.15):
// edge to edge on phones, a thin scrollbar, room for focus outlines (MC2).
//
// Client Component (MC4): it remembers which category is selected, so only
// one is selected at a time. For now nothing is filtered; onCategoryChange
// is there for the product grid and the assembly.

import { useState } from "react";
import { CategoryPill } from "@/components/marketplace/CategoryPill";
import { sampleCategories } from "@/lib/categories";

/** The first pill: no filter. */
export const allCategories = "All";

// The same category names as the homepage, so the two stay in step (MC5).
// Still sample data to confirm (CL6).
const defaultCategoryNames = sampleCategories.map((category) => category.name);

type MarketplaceCategoriesProps = {
  /** Category names, in order, after "All". Defaults to the homepage's categories. */
  categories?: string[];
  /** The category selected at first. Defaults to "All". */
  defaultCategory?: string;
  /** Runs after a pill is chosen, with its name ("All" means no filter). */
  onCategoryChange?: (category: string) => void;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

//   flex gap-2 → one row, 8px between pills (MC1). The pills start at the
//                left, so when they all fit they line up with the page text
const rowStyles = "flex gap-2";

//   overflow-x-auto        → scrolls sideways inside itself when the pills
//                            don't fit, so the page never does (MC2)
//   [scrollbar-width:thin] → a thin scrollbar that mouse users can see and
//                            drag. Phones show their own only while scrolling
// No snapping (MC3): on small pills it feels jumpy.
const scrollStyles = "overflow-x-auto overscroll-x-none [scrollbar-width:thin]";

// Edge to edge, as in the homepage CategoryList (MC2): the negative margins
// pull the row out over PageContainer's side padding, so pills slide off the
// screen edge. The matching padding puts the first pill back in line with the
// page text. The matching scroll padding tells the browser those side strips
// don't count as visible, so when Tab moves to a pill that is partly hidden
// the row scrolls it fully into view (without it, Chrome left the last pill
// 25px cut off). These values must match PageContainer (16px, 24px from
// 640px, 32px from 1024px), so this row must be placed directly inside
// PageContainer. If PageContainer's padding changes, change these too.
const edgeToEdgeStyles =
  "-mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8 " +
  "scroll-px-4 sm:scroll-px-6 lg:scroll-px-8";

//   py-1 → 4px above and below, making the row 44px tall. A scrolling box
//          cuts off anything outside it, and each pill's 44px tap area and
//          focus outline reach 4px beyond the pill, so this keeps both whole
const roomStyles = "py-1";

//   shrink-0 → a pill never squeezes narrower than its text
const itemStyles = "shrink-0";

export function MarketplaceCategories({
  categories = defaultCategoryNames,
  defaultCategory = allCategories,
  onCategoryChange,
  className,
}: MarketplaceCategoriesProps) {
  const [selected, setSelected] = useState(defaultCategory);

  const pillLabels = [allCategories, ...categories];

  function choose(category: string) {
    setSelected(category);
    onCategoryChange?.(category);
  }

  const listClasses = [rowStyles, scrollStyles, edgeToEdgeStyles, roomStyles, className]
    .filter(Boolean)
    .join(" ");

  // role="list": the page's base styles remove list bullets, and Safari's
  // screen reader then stops announcing such a list as a list. Named
  // "Categories" so screen readers hear "Categories, list, 9 items" (MC6).
  // Category names are unique, so each is a stable key.
  return (
    <ul role="list" aria-label="Categories" className={listClasses}>
      {pillLabels.map((label) => (
        <li key={label} className={itemStyles}>
          <CategoryPill
            label={label}
            selected={label === selected}
            onSelect={() => choose(label)}
          />
        </li>
      ))}
    </ul>
  );
}
