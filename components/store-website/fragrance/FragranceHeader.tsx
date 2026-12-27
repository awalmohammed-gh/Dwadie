"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, ShoppingBag } from "lucide-react";
import { useCart } from "@/components/cart/useCart";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { countLabel, countText } from "@/components/store-website/StoreHeaderIcons";
import { StorePhoneMenu } from "@/components/store-website/StorePhoneMenu";
import { FragranceBrand } from "@/components/store-website/fragrance/FragranceBrand";
import { FragranceMenuBar } from "@/components/store-website/fragrance/FragranceMenuBar";
import { FragranceSearch } from "@/components/store-website/fragrance/FragranceSearch";
import { FragranceTopBar } from "@/components/store-website/fragrance/FragranceTopBar";
import { useWishlist } from "@/components/store-website/useWishlist";
import { fragranceWords } from "@/lib/fragrance";
import { storeSearchHref, storeWishlistHref } from "@/lib/store-website";
import { storefrontCartHref } from "@/lib/storefront";
import type { StoreCategoryLink, StorefrontStore } from "@/lib/types";

// The dark top of a Fragrance store's pages:
//
//   "Order via WhatsApp" and the vendor's message   (FragranceTopBar)
//   the name, a wide search box, the saved products and the bag
//   the menu, from 1024px                           (FragranceMenuBar)
//
// The middle row stays in view while the page scrolls. On phones the search
// box has a row of its own and the menu is a drawer. The checkout has a
// shorter header (FragranceCheckoutHeader).
//
// Client Component: it reads the address, the bag and the saved products.

type FragranceHeaderProps = {
  store: StorefrontStore;
  categories: StoreCategoryLink[];
  /** The offers page. Left out when nothing is discounted. */
  offersHref?: string;
  announcement?: string;
  whatsAppHref?: string;
  /** The vendor chose a main colour, so bronze may not be readable on it. */
  hasOwnColour: boolean;
};

// ── Styles ───────────────────────────────────────────────────

const mainRowStyles = "sticky top-0 z-40 bg-store-primary text-surface";
const rowStyles = "flex h-16 items-center justify-between gap-3 lg:h-21 lg:gap-12";
// The drawer's button is dark grey elsewhere.
const brandStyles =
  "flex min-w-0 items-center gap-1.5 lg:shrink-0 [&>button]:text-surface " +
  "[&>button]:hover:bg-surface/12 [&>button]:focus-visible:outline-surface";
const phoneSearchStyles = "bg-store-primary pb-4 lg:hidden";

const iconsStyles = "-mr-2.5 flex shrink-0 items-center sm:gap-1.5";
const iconLinkStyles =
  "relative inline-flex size-11 items-center justify-center rounded-full transition-colors " +
  "duration-150 hover:bg-surface/12 focus-visible:outline-surface";
const countStyles =
  "absolute top-0.5 right-0 flex h-4.5 min-w-4.5 items-center justify-center rounded-full " +
  "bg-surface px-1 text-[11px] leading-none font-semibold text-store-primary tabular-nums";

export function FragranceHeader({
  store,
  categories,
  offersHref,
  announcement,
  whatsAppHref,
  hasOwnColour,
}: FragranceHeaderProps) {
  const cart = useCart(store.slug);
  const wishlist = useWishlist(store.slug);
  const words = fragranceWords(store);
  // The search page has a search box of its own.
  const isSearchPage = usePathname() === storeSearchHref(store);

  return (
    <header className="contents">
      <FragranceTopBar message={announcement} whatsAppHref={whatsAppHref} />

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
              <FragranceBrand store={store} />
            </div>

            <FragranceSearch
              store={store}
              placeholder={words.search}
              className="max-w-172 max-lg:hidden"
            />

            <div className={iconsStyles}>
              <IconLink
                href={storeWishlistHref(store)}
                label={countLabel("Wishlist", wishlist.count, "product", "products")}
                count={wishlist.count}
                icon={<Heart aria-hidden="true" strokeWidth={1.5} className="size-6" />}
              />
              <IconLink
                href={storefrontCartHref(store)}
                label={countLabel("Shopping bag", cart.itemCount, "item", "items")}
                count={cart.itemCount}
                icon={<ShoppingBag aria-hidden="true" strokeWidth={1.5} className="size-6" />}
              />
            </div>
          </div>
        </StoreContainer>
      </div>

      {!isSearchPage && (
        <div className={phoneSearchStyles}>
          <StoreContainer>
            <FragranceSearch store={store} placeholder={words.searchOnPhone} />
          </StoreContainer>
        </div>
      )}

      <FragranceMenuBar
        store={store}
        categories={categories}
        allLabel={words.all}
        offersHref={offersHref}
        hasOwnColour={hasOwnColour}
      />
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
