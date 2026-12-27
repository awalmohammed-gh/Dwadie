"use client";

import { useState } from "react";
import { Heart, House, LayoutGrid, ShoppingCart, User } from "lucide-react";
import { MarketplaceCategorySheet } from "@/components/marketplace/MarketplaceCategorySheet";
import { MobileNavigationItem } from "@/components/marketplace/MobileNavigationItem";
import { favoritesPageHref } from "@/lib/marketplace";
import type { HomeCategoryId } from "@/lib/types";

// The bar along the bottom of a phone's screen on every marketplace page
// (4.26, 17.52): Home, Categories, Cart, Wishlist and Account. It stands in for
// the header's icons and menu row, which phones don't have. Put it after the
// page's footer. From 768px it isn't there.
//
//   Categories  opens the sheet with every category
//   Cart        opens the cart window, as the header's cart does on tablets
//   Account     is the sign in page: shoppers have no accounts of their own yet
//
// Client Component: it remembers whether the categories are open.

export type BottomNavigationItem = "home" | "categories" | "cart" | "wishlist" | "account";

type MobileBottomNavigationProps = {
  /** The page the shopper is on, shown in dark green. Left out on pages that
      are none of the five, such as a product. */
  activeItem?: BottomNavigationItem;
  /** Items in the cart, for the count on Cart. */
  cartCount: number;
  onOpenCart: () => void;
  /** The category the page shows, marked in the sheet. */
  selectedCategory?: HomeCategoryId;
  onSelectCategory: (category: HomeCategoryId) => void;
};

// ── Styles ───────────────────────────────────────────────────

// The bar (MB1): fixed to the bottom, full width, white with a 1px line on
// top. z-40 keeps it above the page. The safe area padding keeps it clear of
// the iPhone home bar (MB3).
const barStyles =
  "fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface " +
  "pb-[env(safe-area-inset-bottom)] md:hidden";

// 60px tall, five items sharing the width.
const rowStyles = "mx-auto flex h-15 max-w-lg items-center px-1.5";

// As tall as the bar, so the end of the page can be scrolled clear of it. As
// green as the footer above it; Account's pages have no footer, only white.
const spaceStyles = "h-[calc(3.75rem+env(safe-area-inset-bottom))] md:hidden";

// ── Component ────────────────────────────────────────────────

export function MobileBottomNavigation({
  activeItem,
  cartCount,
  onOpenCart,
  selectedCategory,
  onSelectCategory,
}: MobileBottomNavigationProps) {
  const [showsCategories, setShowsCategories] = useState(false);
  const spaceColour = activeItem === "account" ? "bg-surface" : "bg-forest";

  return (
    <>
      <div aria-hidden="true" className={`${spaceStyles} ${spaceColour}`} />

      <nav aria-label="Main" className={barStyles}>
        <div className={rowStyles}>
          <MobileNavigationItem
            href="/"
            label="Home"
            icon={<House />}
            active={activeItem === "home"}
          />
          <MobileNavigationItem
            href="/marketplace"
            onClick={() => setShowsCategories(true)}
            label="Categories"
            icon={<LayoutGrid />}
            active={activeItem === "categories"}
          />
          <MobileNavigationItem
            href="/cart"
            onClick={onOpenCart}
            label="Cart"
            icon={<ShoppingCart />}
            count={cartCount}
            active={activeItem === "cart"}
          />
          <MobileNavigationItem
            href={favoritesPageHref}
            label="Wishlist"
            icon={<Heart />}
            active={activeItem === "wishlist"}
          />
          <MobileNavigationItem
            href="/sign-in"
            label="Account"
            icon={<User />}
            active={activeItem === "account"}
          />
        </div>
      </nav>

      <MarketplaceCategorySheet
        open={showsCategories}
        onClose={() => setShowsCategories(false)}
        selectedCategory={selectedCategory}
        onSelectCategory={onSelectCategory}
      />
    </>
  );
}
