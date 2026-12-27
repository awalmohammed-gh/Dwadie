"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { Heart, ShoppingBag, User } from "lucide-react";
import { useCart } from "@/components/cart/useCart";
import { countLabel, countText } from "@/components/store-website/StoreHeaderIcons";
import { useWishlist } from "@/components/store-website/useWishlist";
import { storeWishlistHref } from "@/lib/store-website";
import { storefrontCartHref } from "@/lib/storefront";
import type { StorefrontStore } from "@/lib/types";

// Account, Wishlist and Cart at the right of a Tech store's header (17.34),
// each an icon with its name underneath from 1024px. Search is not here: the
// Tech header has a search box of its own.
//
// "Account" opens the Dwadie sign in page, as on the marketplace. It is left
// out on phones, where the store's name needs the room.
//
// Client Component: it reads this store's cart and wishlist.

// ── Styles ───────────────────────────────────────────────────

const rowStyles = "flex shrink-0 items-center gap-0.5 lg:-mr-3 lg:gap-2";
const linkStyles =
  "relative inline-flex size-11 flex-col items-center justify-center gap-0.5 rounded-control " +
  "text-foreground transition-colors duration-150 hover:text-store-action lg:h-13 lg:w-17";
const nameStyles = "text-xs leading-4 font-medium max-lg:hidden";
const countStyles =
  "absolute top-0.5 right-0.5 flex h-4.5 min-w-4.5 items-center justify-center rounded-full " +
  "bg-store-action px-1 text-[11px] leading-none font-semibold text-surface tabular-nums " +
  "ring-2 ring-surface lg:top-0 lg:right-3.5";

type IconLinkProps = {
  href: string;
  name: string;
  /** What screen readers hear, when it says more than the name. */
  label?: string;
  count?: number;
  icon: ReactNode;
  className?: string;
};

function IconLink({ href, name, label, count = 0, icon, className }: IconLinkProps) {
  return (
    <Link
      href={href}
      aria-label={label ?? name}
      className={[linkStyles, className].filter(Boolean).join(" ")}
    >
      {icon}
      <span className={nameStyles}>{name}</span>
      {count > 0 && (
        <span aria-hidden="true" className={countStyles}>
          {countText(count)}
        </span>
      )}
    </Link>
  );
}

export function TechHeaderIcons({ store }: { store: StorefrontStore }) {
  const cart = useCart(store.slug);
  const wishlist = useWishlist(store.slug);

  return (
    <div className={rowStyles}>
      <IconLink
        href="/sign-in"
        name="Account"
        icon={<User aria-hidden="true" className="size-5.5" />}
        className="max-sm:hidden"
      />
      <IconLink
        href={storeWishlistHref(store)}
        name="Wishlist"
        label={countLabel("Wishlist", wishlist.count, "product", "products")}
        count={wishlist.count}
        icon={<Heart aria-hidden="true" className="size-5.5" />}
      />
      <IconLink
        href={storefrontCartHref(store)}
        name="Cart"
        label={countLabel("Cart", cart.itemCount, "item", "items")}
        count={cart.itemCount}
        icon={<ShoppingBag aria-hidden="true" className="size-5.5" />}
      />
    </div>
  );
}
