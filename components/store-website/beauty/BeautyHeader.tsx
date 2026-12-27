"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, ShoppingBag } from "lucide-react";
import { useCart } from "@/components/cart/useCart";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { countLabel, countText } from "@/components/store-website/StoreHeaderIcons";
import { StorePhoneMenu } from "@/components/store-website/StorePhoneMenu";
import { BeautyBrand } from "@/components/store-website/beauty/BeautyBrand";
import { BeautyMenuBar } from "@/components/store-website/beauty/BeautyMenuBar";
import { BeautySearch } from "@/components/store-website/beauty/BeautySearch";
import { BeautyTopBar } from "@/components/store-website/beauty/BeautyTopBar";
import { useWishlist } from "@/components/store-website/useWishlist";
import { storeSearchHref, storeWishlistHref } from "@/lib/store-website";
import { storefrontCartHref } from "@/lib/storefront";
import type { StoreCategoryLink, StorefrontStore } from "@/lib/types";

// The top of a Beauty store's pages (17.35):
//
//   the vendor's message and WhatsApp   (BeautyTopBar)
//   the name, a search box, the saved products and the bag
//   the menu, from 1024px               (BeautyMenuBar)
//
// The middle row stays in view while the page scrolls. On phones the search
// box has a row of its own and the menu is a drawer. The checkout has a
// shorter header (BeautyCheckoutHeader).
//
// Client Component: it reads the address, the bag and the saved products.

type BeautyHeaderProps = {
  store: StorefrontStore;
  categories: StoreCategoryLink[];
  /** The offers page. Left out when nothing is discounted. */
  offersHref?: string;
  announcement?: string;
  whatsAppHref?: string;
};

// ── Styles ───────────────────────────────────────────────────

const mainRowStyles =
  "sticky top-0 z-40 border-store-primary/12 bg-store-page max-lg:border-b";
const rowStyles = "flex h-16 items-center justify-between gap-3 lg:h-22 lg:gap-12";
const brandStyles = "flex min-w-0 items-center gap-1.5 lg:shrink-0";
const phoneSearchStyles = "border-b border-store-primary/12 bg-store-page py-3 lg:hidden";

const iconsStyles = "-mr-2.5 flex shrink-0 items-center sm:gap-1.5";
const iconLinkStyles =
  "relative inline-flex size-11 items-center justify-center rounded-full text-foreground " +
  "transition-colors duration-150 hover:bg-store-band hover:text-store-primary";
const countStyles =
  "absolute top-0.5 right-0 flex h-4.5 min-w-4.5 items-center justify-center rounded-full " +
  "bg-store-primary px-1 text-[11px] leading-none font-semibold text-surface tabular-nums " +
  "ring-2 ring-store-page";

export function BeautyHeader({
  store,
  categories,
  offersHref,
  announcement,
  whatsAppHref,
}: BeautyHeaderProps) {
  const cart = useCart(store.slug);
  const wishlist = useWishlist(store.slug);
  // The search page has a search box of its own.
  const isSearchPage = usePathname() === storeSearchHref(store);

  return (
    <header className="contents">
      <BeautyTopBar message={announcement} whatsAppHref={whatsAppHref} />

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
              <BeautyBrand store={store} place="header" />
            </div>

            <BeautySearch store={store} className="max-w-160 max-lg:hidden" />

            <div className={iconsStyles}>
              <IconLink
                href={storeWishlistHref(store)}
                label={countLabel("Wishlist", wishlist.count, "product", "products")}
                count={wishlist.count}
                icon={<Heart aria-hidden="true" strokeWidth={1.6} className="size-6" />}
              />
              <IconLink
                href={storefrontCartHref(store)}
                label={countLabel("Shopping bag", cart.itemCount, "item", "items")}
                count={cart.itemCount}
                icon={<ShoppingBag aria-hidden="true" strokeWidth={1.6} className="size-6" />}
              />
            </div>
          </div>
        </StoreContainer>
      </div>

      {!isSearchPage && (
        <div className={phoneSearchStyles}>
          <StoreContainer>
            <BeautySearch store={store} />
          </StoreContainer>
        </div>
      )}

      <BeautyMenuBar store={store} categories={categories} offersHref={offersHref} />
    </header>
  );
}

type IconLinkProps = {
  href: string;
  /** What screen readers hear, with the count. */
  label: string;
  count: number;
  icon: ReactNode;
};

function IconLink({ href, label, count, icon }: IconLinkProps) {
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
