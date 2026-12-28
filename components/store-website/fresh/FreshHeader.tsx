"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, ShoppingBasket } from "lucide-react";
import { useCart } from "@/components/cart/useCart";
import { StoreAnnouncementBar } from "@/components/store-website/StoreAnnouncementBar";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { StorePhoneMenu } from "@/components/store-website/StorePhoneMenu";
import { useWishlist } from "@/components/store-website/useWishlist";
import { FreshBrand } from "@/components/store-website/fresh/FreshBrand";
import { FreshMenuBar } from "@/components/store-website/fresh/FreshMenuBar";
import { FreshSearch } from "@/components/store-website/fresh/FreshSearch";
import { formatCedis } from "@/lib/format-price";
import { countLabel, countText } from "@/lib/header-counts";
import { storeSearchHref, storeWishlistHref } from "@/lib/store-website";
import { storefrontCartHref } from "@/lib/storefront";
import type { StoreCategoryLink, StorefrontStore } from "@/lib/types";

// The top of every page of a Fresh store (17.61), made for finding things fast:
//
//   the vendor's message and "Order on WhatsApp"   (StoreAnnouncementBar)
//   the store's name, a wide search box, the wishlist and the cart's total
//   the categories                                 (FreshMenuBar)
//
// The name and the search box stay in view while the page scrolls. On phones
// the search box has a row of its own. The checkout has a shorter header
// (FreshCheckoutHeader).
//
// Client Component: it reads the address, the cart and the wishlist.

type FreshHeaderProps = {
  store: StorefrontStore;
  categories: StoreCategoryLink[];
  /** Short words under the store's name, on wide screens. */
  tagline?: string;
  /** The offers page. Left out when nothing is discounted. */
  offersHref?: string;
  announcement?: string;
  whatsAppHref?: string;
};

// ── Styles ───────────────────────────────────────────────────

// On a phone held sideways it scrolls away, or it would cover the products.
const stickyStyles =
  "sticky top-0 z-40 bg-surface max-lg:[@media(max-height:560px)]:static";
const rowStyles = "flex h-15 items-center gap-3 lg:h-20 lg:gap-8 xl:gap-12";
const brandStyles = "flex min-w-0 flex-1 items-center gap-1 lg:max-w-80 lg:flex-none";
const phoneSearchStyles = "pb-2.5 lg:hidden";

const iconsStyles = "flex shrink-0 items-center gap-0.5 max-lg:-mr-2 lg:gap-2";
const wishlistStyles =
  "inline-flex size-11 items-center justify-center rounded-full text-foreground " +
  "transition-colors duration-150 hover:bg-store-band hover:text-store-primary";
// From 1024px it shows what the cart comes to.
const cartStyles =
  "inline-flex h-11 min-w-11 items-center justify-center gap-3 rounded-lg text-foreground " +
  "transition-colors duration-150 hover:text-store-primary lg:bg-store-band lg:px-5 " +
  "lg:hover:bg-store-primary-soft";
const cartTotalStyles = "text-[15px] font-bold tabular-nums max-lg:hidden";
const countStyles =
  "absolute -top-1.5 -right-2 flex h-4.5 min-w-4.5 items-center justify-center rounded-full " +
  "bg-store-accent px-1 text-[11px] leading-none font-bold text-surface tabular-nums " +
  "ring-2 ring-surface lg:ring-store-band";

export function FreshHeader({
  store,
  categories,
  tagline,
  offersHref,
  announcement,
  whatsAppHref,
}: FreshHeaderProps) {
  const cart = useCart(store.slug);
  const wishlist = useWishlist(store.slug);
  // The search page has a search box of its own.
  const isSearchPage = usePathname() === storeSearchHref(store);

  return (
    <header className="contents">
      {(announcement !== undefined || whatsAppHref !== undefined) && (
        <StoreAnnouncementBar message={announcement} whatsAppHref={whatsAppHref} />
      )}

      <div className={stickyStyles}>
        <StoreContainer>
          <div className={rowStyles}>
            <div className={brandStyles}>
              <StorePhoneMenu
                store={store}
                categories={categories}
                dealsHref={offersHref}
                dealsLabel="Offers"
              />
              <FreshBrand store={store} tagline={tagline} />
            </div>

            {/* Keeps the icons on the right where there is no search box. */}
            <div className="flex-1 max-lg:hidden">
              {!isSearchPage && <FreshSearch store={store} />}
            </div>

            <div className={iconsStyles}>
              <Link
                href={storeWishlistHref(store)}
                aria-label={countLabel("Wishlist", wishlist.count, "item", "items")}
                className={wishlistStyles}
              >
                <span className="relative">
                  <Heart aria-hidden="true" className="size-5.5" />
                  <Count number={wishlist.count} />
                </span>
              </Link>
              <Link
                href={storefrontCartHref(store)}
                aria-label={countLabel("Cart", cart.itemCount, "item", "items")}
                className={cartStyles}
              >
                <span className="relative">
                  <ShoppingBasket aria-hidden="true" className="size-6" />
                  <Count number={cart.itemCount} />
                </span>
                <span className={cartTotalStyles}>{formatCedis(cart.subtotal)}</span>
              </Link>
            </div>
          </div>

          {!isSearchPage && (
            <div className={phoneSearchStyles}>
              <FreshSearch store={store} />
            </div>
          )}
        </StoreContainer>
      </div>

      <FreshMenuBar store={store} categories={categories} offersHref={offersHref} />
    </header>
  );
}

/** The number in a circle on an icon. Nothing at 0. */
function Count({ number }: { number: number }) {
  if (number === 0) {
    return null;
  }
  return (
    <span aria-hidden="true" className={countStyles}>
      {countText(number)}
    </span>
  );
}
