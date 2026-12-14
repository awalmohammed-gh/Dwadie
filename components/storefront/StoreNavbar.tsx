"use client";

import Link from "next/link";
import { Search, ShoppingBag } from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { StoreCartDialog } from "@/components/storefront/StoreCartDialog";
import { useStoreCart } from "@/components/storefront/StoreCartProvider";
import { StoreLogo } from "@/components/storefront/StoreLogo";
import { StoreNavigationLinks } from "@/components/storefront/StoreNavigationLinks";
import { storefrontHref } from "@/lib/storefront";
import type { StorefrontStore } from "@/lib/types";

// The store's own header (10.3, SV4): white, 60px tall on phones and 68px
// from 1024px, staying at the top while the page scrolls.
//
//   left   the store's logo and name (10.1), linking to its home page
//   middle Products, About, Contact (10.2), from 768px
//   right  a search link to the store's search box, and the cart button
//
// Shoppers see the store's brand here, not Dwadie's (SF). The cart button
// opens the cart dialog (SV11).
//
// Client Component: it reads the cart's count and opens the cart.

type StoreNavbarProps = {
  store: StorefrontStore;
};

// ── Styles ───────────────────────────────────────────────────

// White with a light bottom line, above the page while it scrolls.
const headerStyles =
  "sticky top-0 z-40 border-b border-border bg-surface";

// 60px tall on phones, 68px from 1024px; logo left, actions right.
const rowStyles =
  "flex h-15 items-center justify-between gap-4 lg:h-17";

// The links are hidden on phones, where the page is one short scroll.
const linksStyles = "hidden md:block";

// The search link and the cart button, side by side.
const actionsStyles = "flex shrink-0 items-center gap-1";

// Both actions: a 44px square tap area with 10px corners, grey on hover,
// like the approved IconButton and CartIcon. relative: the count sits on it.
const actionStyles =
  "relative inline-flex size-11 items-center justify-center rounded-control " +
  "text-foreground transition-colors duration-150 hover:bg-muted active:bg-muted";

// 24px icons, like the approved CartIcon (CI1).
const iconStyles = "size-6";

// The cart count, the same as the approved CartIcon (CI2): an 18px dark
// green circle at the top right with white 11px numbers and a white ring.
const countStyles =
  "absolute right-0.5 top-0.5 flex h-4.5 min-w-4.5 items-center justify-center " +
  "rounded-full bg-primary px-1 text-[11px] font-semibold leading-none text-surface " +
  "tabular-nums ring-2 ring-surface";

// Above this the count shows "99+", like the approved CartIcon (CI3).
const largestShownCount = 99;

// What screen readers hear for the cart button: "Cart, empty",
// "Cart, 1 item", "Cart, 3 items", like the approved CartIcon (CI4).
function cartLabel(count: number): string {
  if (count < 1) {
    return "Cart, empty";
  }
  if (count === 1) {
    return "Cart, 1 item";
  }
  return `Cart, ${count} items`;
}

// The count's text: the number, or "99+".
function countText(count: number): string {
  if (count > largestShownCount) {
    return `${largestShownCount}+`;
  }
  return String(count);
}

export function StoreNavbar({ store }: StoreNavbarProps) {
  const cart = useStoreCart();
  const storeHref = storefrontHref(store);

  return (
    <header className={headerStyles}>
      <PageContainer>
        <div className={rowStyles}>
          <StoreLogo name={store.name} logoSrc={store.logoSrc} href={storeHref} />

          <StoreNavigationLinks storeHref={storeHref} className={linksStyles} />

          <div className={actionsStyles}>
            {/* A link, not a search box: it jumps to the store's own search
                above the products (10.13), on this page or the store page. */}
            <Link
              href={`${storeHref}#products`}
              aria-label={`Search ${store.name}`}
              className={actionStyles}
            >
              <Search aria-hidden="true" className={iconStyles} />
            </Link>

            <button
              type="button"
              onClick={cart.openCart}
              aria-label={cartLabel(cart.itemCount)}
              aria-haspopup="dialog"
              className={actionStyles}
            >
              <ShoppingBag aria-hidden="true" className={iconStyles} />
              {cart.itemCount > 0 && (
                <span aria-hidden="true" className={countStyles}>
                  {countText(cart.itemCount)}
                </span>
              )}
            </button>
          </div>
        </div>
      </PageContainer>

      <StoreCartDialog store={store} />
    </header>
  );
}
