"use client";

// The dark green category bar under the marketplace header. Five links from
// the owner's design, spread across the bar from 1024px.
//
// Below 1024px the bar scrolls sideways inside itself, and has room for the
// three categories the design leaves out. On computers those are in the
// filters of the marketplace page.
//
// Choosing a category calls onSelectCategory; the page decides what that
// does. "Gadgets & Accessories" is a search, so it is a plain link.

import Link from "next/link";
import { Headphones } from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { gadgetsSearchHref } from "@/lib/marketplace";
import type { HomeCategoryId } from "@/lib/types";
import { categoryIcons } from "./categoryIcons";

type MarketplaceCategoryBarProps = {
  selectedCategory: HomeCategoryId;
  onSelectCategory: (category: HomeCategoryId) => void;
};

type BarCategory = Exclude<HomeCategoryId, "All">;

const beforeGadgets: { category: BarCategory; label: string }[] = [
  { category: "Fashion", label: "Fashion" },
  { category: "Beauty", label: "Beauty & Skincare" },
  { category: "Electronics", label: "Electronics" },
];

const smallScreenCategories: BarCategory[] = ["Food & Drinks", "Groceries", "Arts & Crafts"];

// ── Styles ───────────────────────────────────────────────────

// One row that scrolls sideways when it doesn't fit, with the scrollbar
// hidden. overscroll-x-none stops a swipe at the end from moving the page.
// From 1024px the five links spread across the whole width. The row's side
// padding is halved there (the ! overrides PageContainer's), because each
// link has the other half: the first icon and last word meet the page edges.
const rowStyles =
  "flex items-center gap-1 py-1 " +
  "overflow-x-auto overscroll-x-none [scrollbar-width:none] " +
  "lg:justify-between lg:px-4!";

// One link: an icon and words, never wrapping. The keyboard outline is lime
// and drawn inside (-2px), so the scrolling row doesn't cut it off.
const itemStyles =
  "flex min-h-10 shrink-0 items-center gap-2.5 rounded-lg px-3 lg:min-h-9 lg:px-4 " +
  "text-sm font-semibold whitespace-nowrap " +
  "hover:bg-surface/12 " +
  "focus-visible:-outline-offset-2 focus-visible:outline-accent";

// The chosen category is lime on a lighter band; the others are white.
const chosenColours = "bg-surface/15 text-accent";
const otherColours = "text-surface";

const iconStyles = "size-5 shrink-0";

export function MarketplaceCategoryBar({
  selectedCategory,
  onSelectCategory,
}: MarketplaceCategoryBarProps) {
  function renderCategory(category: BarCategory, label: string, layout = "") {
    const Icon = categoryIcons[category];
    const isChosen = selectedCategory === category;
    let colours = otherColours;
    if (isChosen) {
      colours = chosenColours;
    }

    return (
      <button
        key={category}
        type="button"
        aria-pressed={isChosen}
        onClick={() => onSelectCategory(category)}
        className={`${itemStyles} ${colours} ${layout}`}
      >
        <Icon aria-hidden="true" className={iconStyles} />
        {label}
      </button>
    );
  }

  return (
    <nav id="categories" aria-label="Marketplace categories" className="bg-forest">
      <PageContainer className={rowStyles}>
        {beforeGadgets.map(({ category, label }) => renderCategory(category, label))}
        <Link href={gadgetsSearchHref} className={`${itemStyles} ${otherColours}`}>
          <Headphones aria-hidden="true" className={iconStyles} />
          Gadgets &amp; Accessories
        </Link>
        {renderCategory("Home & Living", "Home & Living")}
        {smallScreenCategories.map((category) => renderCategory(category, category, "lg:hidden"))}
      </PageContainer>
    </nav>
  );
}
