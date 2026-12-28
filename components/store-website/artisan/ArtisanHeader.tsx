"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, ShoppingBag } from "lucide-react";
import { useCart } from "@/components/cart/useCart";
import { StoreAnnouncementBar } from "@/components/store-website/StoreAnnouncementBar";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { countLabel, countText } from "@/lib/header-counts";
import { StorePhoneMenu } from "@/components/store-website/StorePhoneMenu";
import { StoreWordmark } from "@/components/store-website/StoreWordmark";
import { ArtisanMenuBar } from "@/components/store-website/artisan/ArtisanMenuBar";
import { ArtisanSearch } from "@/components/store-website/artisan/ArtisanSearch";
import { useWishlist } from "@/components/store-website/useWishlist";
import { storeSearchHref, storeWishlistHref } from "@/lib/store-website";
import { storefrontCartHref, storefrontHref } from "@/lib/storefront";
import type { StoreCategoryLink, StorefrontStore } from "@/lib/types";

// The top of every page of an Artisan store (17.59):
//
//   the vendor's message and "Order on WhatsApp"   (StoreAnnouncementBar)
//   the store's name, a wide search box, the wishlist and the cart
//   the menu                                       (ArtisanMenuBar)
//
// The middle row stays in view while the page scrolls. On phones the search
// box has a row of its own. The checkout has a shorter header
// (ArtisanCheckoutHeader).
//
// Client Component: it reads the address, the cart and the wishlist.

type ArtisanHeaderProps = {
  store: StorefrontStore;
  categories: StoreCategoryLink[];
  /** The offers page. Left out when nothing is discounted. */
  offersHref?: string;
  announcement?: string;
  whatsAppHref?: string;
};

// ── Styles ───────────────────────────────────────────────────

const mainRowStyles = "sticky top-0 z-40 bg-store-page";
const rowStyles = "flex h-16 items-center gap-3 lg:h-20 lg:gap-10 xl:gap-14";
const brandStyles = "flex min-w-0 flex-1 items-center gap-1 lg:max-w-80 lg:flex-none";
const phoneSearchStyles = "bg-store-page pb-3 lg:hidden";

const iconsStyles = "flex shrink-0 items-center max-xl:-mr-2.5 xl:gap-2";
// From 1280px the word stands beside the icon.
const iconLinkStyles =
  "inline-flex h-11 min-w-11 items-center justify-center gap-2 rounded-control text-[15px] " +
  "font-medium text-foreground transition-colors duration-150 hover:text-store-action xl:px-2";
const countStyles =
  "absolute -top-1.5 -right-2 flex h-4.5 min-w-4.5 items-center justify-center rounded-full " +
  "bg-store-accent px-1 text-[11px] leading-none font-semibold text-surface tabular-nums " +
  "ring-2 ring-store-page";

export function ArtisanHeader({
  store,
  categories,
  offersHref,
  announcement,
  whatsAppHref,
}: ArtisanHeaderProps) {
  const cart = useCart(store.slug);
  const wishlist = useWishlist(store.slug);
  // The search page has a search box of its own.
  const isSearchPage = usePathname() === storeSearchHref(store);

  return (
    <header className="contents">
      {(announcement !== undefined || whatsAppHref !== undefined) && (
        <StoreAnnouncementBar message={announcement} whatsAppHref={whatsAppHref} />
      )}

      <div className={mainRowStyles}>
        <StoreContainer>
          <div className={rowStyles}>
            <div className={brandStyles}>
              <StorePhoneMenu
                store={store}
                categories={categories}
                dealsHref={offersHref}
                dealsLabel="Offers"
              />
              <StoreWordmark
                name={store.name}
                logoSrc={store.logoSrc}
                href={storefrontHref(store)}
              />
            </div>

            {/* Keeps the icons on the right where there is no search box. */}
            <div className="flex-1 max-lg:hidden">
              {!isSearchPage && <ArtisanSearch store={store} />}
            </div>

            <div className={iconsStyles}>
              <IconLink
                href={storeWishlistHref(store)}
                word="Wishlist"
                label={countLabel("Wishlist", wishlist.count, "product", "products")}
                count={wishlist.count}
                icon={<Heart aria-hidden="true" strokeWidth={1.75} className="size-6" />}
              />
              <IconLink
                href={storefrontCartHref(store)}
                word="Cart"
                label={countLabel("Cart", cart.itemCount, "item", "items")}
                count={cart.itemCount}
                icon={<ShoppingBag aria-hidden="true" strokeWidth={1.75} className="size-6" />}
              />
            </div>
          </div>
        </StoreContainer>
      </div>

      {!isSearchPage && (
        <div className={phoneSearchStyles}>
          <StoreContainer>
            <ArtisanSearch store={store} />
          </StoreContainer>
        </div>
      )}

      <ArtisanMenuBar store={store} categories={categories} offersHref={offersHref} />
    </header>
  );
}

type IconLinkProps = {
  href: string;
  word: string;
  /** What screen readers hear, with the count. */
  label: string;
  count: number;
  icon: ReactNode;
};

function IconLink({ href, word, label, count, icon }: IconLinkProps) {
  return (
    <Link href={href} aria-label={label} className={iconLinkStyles}>
      <span className="relative">
        {icon}
        {count > 0 && (
          <span aria-hidden="true" className={countStyles}>
            {countText(count)}
          </span>
        )}
      </span>
      <span className="max-xl:hidden">{word}</span>
    </Link>
  );
}
