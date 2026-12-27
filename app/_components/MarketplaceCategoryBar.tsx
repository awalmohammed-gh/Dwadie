"use client";

// The menu row under the marketplace header, on the same dark green (17.42):
// "All Categories" with a menu of every category, then the most used links.
// The links scroll sideways inside the row where they don't fit. Phones don't
// have it: their categories are in the bar at the bottom of the screen (17.52).
//
// Choosing a category calls onSelectCategory; the page decides what that does.

import { useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { LayoutGrid, Menu } from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { marketplaceCategories, marketplaceDealsHref, startSellingPageHref } from "@/lib/marketplace";
import type { HomeCategoryId } from "@/lib/types";
import { categoryIcons } from "./categoryIcons";

type MarketplaceCategoryBarProps = {
  selectedCategory: HomeCategoryId;
  onSelectCategory: (category: HomeCategoryId) => void;
};

/** The categories with a place of their own in the row. */
const rowCategories: { category: HomeCategoryId; label: string }[] = [
  { category: "Arts & Crafts", label: "Made in Ghana" },
  { category: "Fashion", label: "Fashion" },
  { category: "Electronics", label: "Electronics" },
  { category: "Home & Living", label: "Home & Living" },
  { category: "Beauty", label: "Beauty" },
];

// ── Styles ───────────────────────────────────────────────────

const rowStyles = "flex items-center gap-1";

// "All Categories", with a thin line after it.
const menuButtonStyles =
  "flex min-h-11 shrink-0 items-center gap-2.5 border-r border-surface/20 pr-4 " +
  "text-sm font-bold whitespace-nowrap text-surface hover:text-gold focus-visible:outline-gold";

// The links scroll sideways with the scrollbar hidden. overscroll-x-none
// stops a swipe at the end from moving the page.
const linksStyles =
  "flex min-w-0 flex-1 items-center overflow-x-auto overscroll-x-none [scrollbar-width:none]";

// The keyboard outline is drawn inside (-2px), so the scrolling row doesn't
// cut it off.
const itemStyles =
  "flex min-h-11 shrink-0 items-center px-3 text-[13px] xl:px-2.5 font-medium whitespace-nowrap " +
  "hover:text-gold focus-visible:-outline-offset-2 focus-visible:outline-gold";

// The menu: a white card under the button, one category to a line. On a short
// screen it scrolls.
const menuStyles =
  "absolute top-full left-0 z-40 max-h-[65dvh] w-64 overflow-y-auto rounded-b-xl " +
  "border border-t-0 border-border bg-surface p-2 shadow-lg";
const menuItemStyles =
  "flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-left text-sm font-medium text-foreground hover:bg-cream";

const noteStyles = "hidden shrink-0 pl-4 text-[13px] font-semibold text-gold xl:block";

export function MarketplaceCategoryBar({ selectedCategory, onSelectCategory }: MarketplaceCategoryBarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  // Escape closes the menu and puts focus back on its button.
  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape" && isOpen) {
      event.preventDefault();
      setIsOpen(false);
      menuButton.current?.focus();
    }
  }

  function chooseFromMenu(category: HomeCategoryId) {
    setIsOpen(false);
    onSelectCategory(category);
  }

  return (
    <nav aria-label="Marketplace categories" className="relative z-10 border-t border-surface/12 bg-forest max-md:hidden">
      <PageContainer className={rowStyles}>
        <div className="relative" onKeyDown={handleKeyDown}>
          <button
            ref={menuButton}
            type="button"
            aria-expanded={isOpen}
            onClick={() => setIsOpen(!isOpen)}
            className={menuButtonStyles}
          >
            <Menu aria-hidden="true" className="size-4.5" /> All Categories
          </button>
          {isOpen && (
            <>
              {/* A see-through layer over the page: a tap anywhere else closes the menu. */}
              <div aria-hidden="true" onClick={() => setIsOpen(false)} className="fixed inset-0 z-30" />
              <ul aria-label="All categories" className={menuStyles}>
                {marketplaceCategories.map((category) => {
                  const Icon = category === "All" ? LayoutGrid : categoryIcons[category];
                  return (
                    <li key={category}>
                      <button type="button" onClick={() => chooseFromMenu(category)} className={menuItemStyles}>
                        <Icon aria-hidden="true" className="size-5 shrink-0 text-forest" />
                        {category === "All" ? "All products" : category}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </>
          )}
        </div>

        <div className={linksStyles}>
          <Link href={marketplaceDealsHref} className={`${itemStyles} text-surface`}>Today&apos;s Deals</Link>
          <Link href="/#best-sellers" className={`${itemStyles} text-surface`}>Best Sellers</Link>
          <Link href="/#new-arrivals" className={`${itemStyles} text-surface`}>New Arrivals</Link>
          {rowCategories.map(({ category, label }) => {
            const isChosen = category === selectedCategory;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isChosen}
                onClick={() => onSelectCategory(category)}
                className={`${itemStyles} ${isChosen ? "font-bold text-gold" : "text-surface"}`}
              >
                {label}
              </button>
            );
          })}
          <Link href={startSellingPageHref} className={`${itemStyles} text-surface`}>Sell on Dwadie</Link>
        </div>

        <p className={noteStyles}>Order directly on WhatsApp</p>
      </PageContainer>
    </nav>
  );
}
