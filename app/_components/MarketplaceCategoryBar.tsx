"use client";

// The dark green category bar under the marketplace header:
//
//   All Categories   a button opening a panel with every category
//   featured row     the main categories as buttons, scrolling sideways
//                    when they don't fit
//   More             from 768px, a panel with the rest (Groceries)
//
// Choosing a category calls onSelectCategory; the page decides what that
// does (filter the homepage, or open the catalog).
//
// A panel closes on Escape (focus goes back to its button), on a click
// outside the bar, or when focus moves out of the bar.

import { useEffect, useId, useRef, useState, type FocusEvent, type KeyboardEvent } from "react";
import Link from "next/link";
import {
  ArrowRight, ChevronDown, CookingPot, House, Laptop, LayoutGrid, Menu, Palette, Shirt, ShoppingBasket, SprayCan,
} from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { marketplacePageHref } from "@/lib/marketplace";
import type { HomeCategoryId } from "@/lib/types";

type MarketplaceCategoryBarProps = {
  selectedCategory: HomeCategoryId;
  onSelectCategory: (category: HomeCategoryId) => void;
};

const categories = [
  { name: "Fashion", label: "Fashion & Style", icon: Shirt },
  { name: "Beauty", label: "Beauty & Skincare", icon: SprayCan },
  { name: "Food & Drinks", label: "Food & Drinks", icon: CookingPot },
  { name: "Electronics", label: "Electronics", icon: Laptop },
  { name: "Home & Living", label: "Home & Living", icon: House },
  { name: "Arts & Crafts", label: "Arts & Crafts", icon: Palette },
  { name: "Groceries", label: "Groceries", icon: ShoppingBasket },
] as const;

// The categories shown in the bar itself. Groceries sits in the "More" menu
// to keep the bar on one line at 1024px.
const featuredCategories = categories.filter(({ name }) => name !== "Groceries");

// ── Styles ───────────────────────────────────────────────────

// The dropdown panels ("All Categories" and "More"): a 240px cream card
// under the button, never wider than the screen less 32px, at most 400px
// or 60% of the screen tall, scrolling inside itself when longer.
// z-50 puts it over the page and the rest of the sticky header.
const panelStyles =
  "absolute top-full z-50 mt-2 w-60 max-w-[calc(100vw-2rem)] " +
  "max-h-[min(25rem,60dvh)] overflow-y-auto overscroll-contain " +
  "rounded-2xl border border-[#efe7da] bg-[#fdfaf4] p-2 text-foreground shadow-xl";

// A row in a panel: icon and words, 36px tall, soft green on hover.
const rowStyles = "flex min-h-9 w-full items-center gap-2.5 rounded-lg px-2.5 text-left text-sm hover:bg-primary-soft";

// The chosen category's row in the "All Categories" panel.
const chosenRowStyles = "bg-primary-soft font-semibold text-primary";

// "All Categories": a brighter green button on the dark green bar, 176px
// wide from 640px. Its keyboard outline is yellow (accent) so it shows on green.
const allCategoriesButtonStyles =
  "my-1.5 flex h-9 items-center gap-2 rounded-lg bg-[#18823c] px-3 sm:min-w-44 sm:px-3.5 " +
  "text-xs font-extrabold text-surface sm:text-sm " +
  "hover:bg-[#146e33] focus-visible:outline-accent";

// The featured categories: one row that scrolls sideways when it doesn't
// fit, with the scrollbar hidden. overscroll-x-none stops a swipe at the end
// from moving the page.
const featuredRowStyles = "flex min-w-0 items-center gap-0.5 overflow-x-auto overscroll-x-none py-1 [scrollbar-width:none]";

// A featured category button: white text on the bar, never wrapping.
// The keyboard outline is drawn inside (-2px) so the scrolling row doesn't
// cut it off.
const featuredButtonStyles =
  "flex h-9 shrink-0 items-center gap-2 rounded-lg px-2.5 xl:px-3.5 " +
  "text-xs font-semibold whitespace-nowrap " +
  "hover:bg-surface/12 focus-visible:-outline-offset-2 focus-visible:outline-accent";
// The chosen one is yellow on a lighter band; the others white.
const featuredChosenColours = "bg-surface/15 text-accent";
const featuredOtherColours = "text-surface";

// "More": white text, shown from 768px only.
const moreButtonStyles =
  "flex h-9 items-center gap-1 rounded-lg px-2.5 text-xs font-semibold text-surface " +
  "hover:bg-surface/12 focus-visible:outline-accent";

export function MarketplaceCategoryBar({ selectedCategory, onSelectCategory }: MarketplaceCategoryBarProps) {
  const [openMenu, setOpenMenu] = useState<"all" | "more" | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const allTrigger = useRef<HTMLButtonElement>(null);
  const moreTrigger = useRef<HTMLButtonElement>(null);
  const allId = useId();
  const moreId = useId();

  const allOpen = openMenu === "all";
  const moreOpen = openMenu === "more";

  // While a panel is open, a press anywhere outside the bar closes it.
  useEffect(() => {
    if (!openMenu) {
      return;
    }
    function closeOutside(event: PointerEvent) {
      if (event.target instanceof Node && !navRef.current?.contains(event.target)) {
        setOpenMenu(null);
      }
    }
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [openMenu]);

  // Tabbing out of the bar closes the panel. relatedTarget is where focus
  // went; it is empty when the page itself lost focus, and then the panel stays.
  function closeOnBlur(event: FocusEvent<HTMLElement>) {
    if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
      setOpenMenu(null);
    }
  }

  // Puts focus back on the button of the panel that is open.
  function focusOpenTrigger() {
    if (openMenu === "all") {
      allTrigger.current?.focus();
    } else if (openMenu === "more") {
      moreTrigger.current?.focus();
    }
  }

  function closeOnEscape(event: KeyboardEvent<HTMLElement>) {
    if (event.key !== "Escape" || !openMenu) {
      return;
    }
    event.preventDefault();
    focusOpenTrigger();
    setOpenMenu(null);
  }

  // Focus goes back to the panel's button first, because the row that was
  // clicked disappears with the panel.
  function chooseCategory(category: HomeCategoryId) {
    focusOpenTrigger();
    setOpenMenu(null);
    onSelectCategory(category);
  }

  function toggleMenu(menu: "all" | "more") {
    if (openMenu === menu) {
      setOpenMenu(null);
    } else {
      setOpenMenu(menu);
    }
  }

  // The row's styles in the "All Categories" panel, highlighted when chosen.
  function panelRowStyles(category: HomeCategoryId) {
    if (selectedCategory === category) {
      return `${rowStyles} ${chosenRowStyles}`;
    }
    return rowStyles;
  }

  function featuredStyles(category: HomeCategoryId) {
    if (selectedCategory === category) {
      return `${featuredButtonStyles} ${featuredChosenColours}`;
    }
    return `${featuredButtonStyles} ${featuredOtherColours}`;
  }

  return (
    <nav
      ref={navRef}
      id="categories"
      aria-label="Marketplace categories"
      className="bg-[#073f30] text-surface shadow-sm"
      onKeyDown={closeOnEscape}
      onBlur={closeOnBlur}
    >
      <PageContainer className="flex items-center gap-2 sm:gap-4">
        <div className="relative shrink-0">
          <button
            ref={allTrigger}
            type="button"
            aria-expanded={allOpen}
            aria-controls={allOpen ? allId : undefined}
            onClick={() => toggleMenu("all")}
            className={allCategoriesButtonStyles}
          >
            <Menu aria-hidden="true" className="size-4 shrink-0" />
            All Categories
            {/* The arrow turns to point up while the panel is open. */}
            <ChevronDown aria-hidden="true" className={allOpen ? "size-3.5 shrink-0 rotate-180" : "size-3.5 shrink-0"} />
          </button>
          {allOpen && (
            <div id={allId} className={`${panelStyles} left-0`}>
              <p className="border-b border-border/70 px-2.5 py-2 font-heading text-sm font-extrabold text-foreground">Shop by Category</p>
              <ul className="my-1">
                <li>
                  <button
                    type="button"
                    aria-pressed={selectedCategory === "All"}
                    onClick={() => chooseCategory("All")}
                    className={panelRowStyles("All")}
                  >
                    <LayoutGrid aria-hidden="true" className="size-4 shrink-0 text-primary" />
                    All products
                  </button>
                </li>
                {categories.map(({ name, label, icon: Icon }) => (
                  <li key={name}>
                    <button
                      type="button"
                      aria-pressed={selectedCategory === name}
                      onClick={() => chooseCategory(name)}
                      className={panelRowStyles(name)}
                    >
                      <Icon aria-hidden="true" className="size-4 shrink-0 text-primary" />
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
              <Link href={marketplacePageHref} onClick={() => setOpenMenu(null)} className="flex min-h-9 items-center gap-1.5 border-t border-border px-2.5 pt-1.5 text-xs font-bold text-primary hover:underline">
                View all categories <ArrowRight aria-hidden="true" className="size-3.5" />
              </Link>
            </div>
          )}
        </div>

        <div className={featuredRowStyles}>
          {featuredCategories.map(({ name, icon: Icon }) => (
            <button
              key={name}
              type="button"
              aria-pressed={selectedCategory === name}
              onClick={() => chooseCategory(name)}
              className={featuredStyles(name)}
            >
              <Icon aria-hidden="true" className="size-4 shrink-0" /> {name}
            </button>
          ))}
        </div>
        <div className="relative hidden shrink-0 md:block">
          <button
            ref={moreTrigger}
            type="button"
            aria-expanded={moreOpen}
            aria-controls={moreOpen ? moreId : undefined}
            onClick={() => toggleMenu("more")}
            className={moreButtonStyles}
          >
            More <ChevronDown aria-hidden="true" className="size-3.5" />
          </button>
          {moreOpen && (
            <div id={moreId} className={`${panelStyles} right-0`}>
              <button type="button" aria-pressed={selectedCategory === "Groceries"} onClick={() => chooseCategory("Groceries")} className={rowStyles}>
                <ShoppingBasket aria-hidden="true" className="size-4 text-primary" /> Groceries
              </button>
              <Link href={marketplacePageHref} onClick={() => setOpenMenu(null)} className={rowStyles}>Browse all products</Link>
            </div>
          )}
        </div>
      </PageContainer>
    </nav>
  );
}
