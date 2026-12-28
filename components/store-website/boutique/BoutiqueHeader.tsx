"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, ShoppingBag } from "lucide-react";
import { useCart } from "@/components/cart/useCart";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { countLabel, countText } from "@/components/store-website/StoreHeaderIcons";
import { StorePhoneMenu } from "@/components/store-website/StorePhoneMenu";
import { BoutiqueMenuBar } from "@/components/store-website/boutique/BoutiqueMenuBar";
import { BoutiqueSearch } from "@/components/store-website/boutique/BoutiqueSearch";
import { BoutiqueTopBar } from "@/components/store-website/boutique/BoutiqueTopBar";
import { useWishlist } from "@/components/store-website/useWishlist";
import { Avatar } from "@/components/ui/Avatar";
import { storeSearchHref, storeWishlistHref } from "@/lib/store-website";
import { storefrontCartHref, storefrontHref } from "@/lib/storefront";
import type { StoreCategoryLink, StorefrontStore } from "@/lib/types";

// The top of every page of a Boutique store:
//
//   the vendor's message and "Order on WhatsApp"   (BoutiqueTopBar)
//   the store's name, a wide search box, the saved products and the bag
//   the menu                                       (BoutiqueMenuBar)
//
// The middle row stays in view while the page scrolls. On phones the search
// box has a row of its own. The checkout has a shorter header
// (BoutiqueCheckoutHeader).
//
// Client Component: it reads the address, the bag and the saved products.

type BoutiqueHeaderProps = {
  store: StorefrontStore;
  categories: StoreCategoryLink[];
  /** The categories the vendor shows on the homepage, by slug. */
  featuredSlugs: string[];
  /** The offers page. Left out when nothing is discounted. */
  offersHref?: string;
  announcement?: string;
  whatsAppHref?: string;
};

// ── Styles ───────────────────────────────────────────────────

const mainRowStyles = "sticky top-0 z-40 bg-store-page";
const rowStyles =
  "flex h-16 items-center justify-between gap-2 " +
  "lg:grid lg:h-19 " +
  "lg:grid-cols-[minmax(0,1fr)_minmax(0,32rem)_minmax(0,1fr)] lg:gap-6 " +
  "xl:grid-cols-[minmax(0,1fr)_minmax(0,36rem)_minmax(0,1fr)]";
const brandStyles = "flex min-w-0 flex-1 items-center gap-1.5";
const nameLinkStyles = "inline-flex min-h-11 min-w-0 items-center gap-3 rounded-sm pr-1";

// The name in the serif font and the store's colour: up to two lines, never
// cut short to a few letters.
const nameStyles =
  "line-clamp-2 font-heading text-[1.375rem] leading-[1.05] font-semibold tracking-[-0.03em] " +
  "text-store-action sm:text-[1.75rem] xl:text-[2.125rem]";

const phoneSearchStyles = "bg-store-page pb-2 lg:hidden";

const iconsStyles = "-mr-2.5 flex shrink-0 items-center sm:gap-1.5 lg:col-start-3 lg:justify-self-end";
const iconLinkStyles =
  "relative inline-flex size-11 items-center justify-center rounded-full text-foreground " +
  "transition-colors duration-150 hover:bg-store-band/60 hover:text-store-action";
const countStyles =
  "absolute top-0.5 right-0 flex h-4.5 min-w-4.5 items-center justify-center rounded-full " +
  "bg-store-action px-1 text-[11px] leading-none font-semibold text-surface tabular-nums";

export function BoutiqueHeader({
  store,
  categories,
  featuredSlugs,
  offersHref,
  announcement,
  whatsAppHref,
}: BoutiqueHeaderProps) {
  const cart = useCart(store.slug);
  const wishlist = useWishlist(store.slug);
  // The search page has a search box of its own.
  const isSearchPage = usePathname() === storeSearchHref(store);

  return (
    <header className="contents">
      <BoutiqueTopBar message={announcement} whatsAppHref={whatsAppHref} />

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
              <Link href={storefrontHref(store)} className={nameLinkStyles}>
                {store.logoSrc !== undefined && (
                  <Avatar name={store.name} src={store.logoSrc} size="md" decorative />
                )}
                <span className={nameStyles}>{store.name}</span>
              </Link>
            </div>

            {!isSearchPage && <BoutiqueSearch store={store} className="max-lg:hidden" />}

            <div className={iconsStyles}>
              <IconLink
                href={storeWishlistHref(store)}
                label={countLabel("Wishlist", wishlist.count, "piece", "pieces")}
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
            <BoutiqueSearch store={store} />
          </StoreContainer>
        </div>
      )}

      <BoutiqueMenuBar
        store={store}
        categories={categories}
        featuredSlugs={featuredSlugs}
        offersHref={offersHref}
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
