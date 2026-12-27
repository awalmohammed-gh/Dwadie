"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { Heart, ShoppingBag } from "lucide-react";
import { useCart } from "@/components/cart/useCart";
import { NavbarSearch } from "@/components/layout/NavbarSearch";
import { useWishlist } from "@/components/store-website/useWishlist";
import { storeSearchHref, storeWishlistHref } from "@/lib/store-website";
import { storefrontCartHref } from "@/lib/storefront";
import type { StorefrontStore } from "@/lib/types";

// The icons at the right of a store website's header (16.9):
//
//   search    opens a search field for this store
//   wishlist  the products the shopper saved, with how many
//   cart      the store's cart, with how many items
//
// Each is a link with a 44px tap area. The counts work like the approved
// store navbar's cart count (CI2 to CI4): a small circle in the store's
// colour, hidden at 0, "99+" above 99, and spoken as part of the link's
// name ("Cart, 3 items") because the circle itself is silent.
//
// Client Component: it reads this store's cart and wishlist.

type StoreHeaderIconsProps = {
  store: StorefrontStore;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// The three links side by side.
const rowStyles = "flex shrink-0 items-center gap-0.5 sm:gap-1";

// Each link: a 44px square with 10px corners, grey on hover. relative:
// the count sits on it.
const iconLinkStyles =
  "relative inline-flex size-11 items-center justify-center rounded-control " +
  "text-foreground transition-colors duration-150 hover:bg-muted active:bg-muted";

// 22px icons.
const iconStyles = "size-5.5";

// The count: an 18px circle in the template's interactive action colour at
// the top right (for example Electric Blue on Tech, Burgundy on Boutique,
// Craft Green on Artisan), white 11px numbers, and a white ring.
const countStyles =
  "absolute right-0.5 top-0.5 flex h-4.5 min-w-4.5 items-center justify-center " +
  "rounded-full bg-store-action px-1 text-[11px] leading-none font-semibold " +
  "text-surface tabular-nums ring-2 ring-surface";

// Above this the count shows "99+".
const largestShownCount = 99;

/** "Wishlist, empty", "Wishlist, 1 product", "Wishlist, 4 products". */
export function countLabel(name: string, count: number, singular: string, plural: string): string {
  if (count < 1) {
    return `${name}, empty`;
  }
  if (count === 1) {
    return `${name}, 1 ${singular}`;
  }
  return `${name}, ${count} ${plural}`;
}

/** The number in the circle: the count, or "99+". */
export function countText(count: number): string {
  if (count > largestShownCount) {
    return `${largestShownCount}+`;
  }
  return String(count);
}

type CountLinkProps = {
  href: string;
  /** What screen readers hear, with the count. */
  label: string;
  count: number;
  icon: ReactNode;
};

/** One icon link with its count circle (only when above 0). */
function CountLink({ href, label, count, icon }: CountLinkProps) {
  return (
    <Link href={href} aria-label={label} className={iconLinkStyles}>
      {icon}
      {count > 0 && (
        <span aria-hidden="true" className={countStyles}>
          {countText(count)}
        </span>
      )}
    </Link>
  );
}

export function StoreHeaderIcons({ store, className }: StoreHeaderIconsProps) {
  const cart = useCart(store.slug);
  const wishlist = useWishlist(store.slug);

  let rowClasses = rowStyles;
  if (className !== undefined) {
    rowClasses = `${rowStyles} ${className}`;
  }

  return (
    <div className={rowClasses}>
      <NavbarSearch
        searchHref={storeSearchHref(store)}
        label={`Search ${store.name}`}
        className={iconLinkStyles}
        iconClassName={iconStyles}
      />

      <CountLink
        href={storeWishlistHref(store)}
        label={countLabel("Wishlist", wishlist.count, "product", "products")}
        count={wishlist.count}
        icon={<Heart aria-hidden="true" className={iconStyles} />}
      />

      <CountLink
        href={storefrontCartHref(store)}
        label={countLabel("Cart", cart.itemCount, "item", "items")}
        count={cart.itemCount}
        icon={<ShoppingBag aria-hidden="true" className={iconStyles} />}
      />
    </div>
  );
}
