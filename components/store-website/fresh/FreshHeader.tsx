"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Heart,
  ShoppingBasket,
  ShoppingCart,
} from "lucide-react";
import { useCart } from "@/components/cart/useCart";
import { NavbarSearch } from "@/components/layout/NavbarSearch";
import { StoreAnnouncementBar } from "@/components/store-website/StoreAnnouncementBar";
import { StoreCategoriesMenu } from "@/components/store-website/StoreCategoriesMenu";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { StorePhoneMenu } from "@/components/store-website/StorePhoneMenu";
import { useWishlist } from "@/components/store-website/useWishlist";
import { Avatar } from "@/components/ui/Avatar";
import {
  isCurrentLink,
  storeMenuLinks,
  storeSearchHref,
  storeWishlistHref,
} from "@/lib/store-website";
import { storefrontCartHref, storefrontHref } from "@/lib/storefront";
import type { StoreCategoryLink, StorefrontStore } from "@/lib/types";

// Template 3 (Fresh) Phase 1: Header and navigation.
//
// Designed for supermarkets, grocery stores, produce sellers and food
// provision businesses where quick product discovery is essential:
//   - Optional delivery/pickup announcement bar above the header.
//   - Vendor logo (or cheerful green-and-orange basket mark) with bold
//     Plus Jakarta Sans store name and optional tagline.
//   - A navbar search dropdown for finding groceries in the store.
//   - Home, Shop, Categories (accessible vendor-category dropdown), About
//     and Contact links, with a Fresh Green pill highlight on the active page.
//   - Wishlist and Shopping Cart links with warm-orange live count badges,
//     plus the responsive mobile drawer menu below 1024px.

type FreshHeaderProps = {
  store: StorefrontStore;
  /** Active populated categories belonging to this vendor. */
  categories: StoreCategoryLink[];
  /** Short tagline shown under the store name on desktop when space permits. */
  tagline?: string;
  /** Optional delivery or pickup information bar message. */
  announcement?: string;
  /** Direct WhatsApp chat link for the optional top bar. */
  whatsAppHref?: string;
};

// ── Styles ───────────────────────────────────────────────────

const headerWrapStyles = "sticky top-0 z-40 bg-surface";
const navSurfaceStyles = "border-b border-border bg-surface";

const topRowStyles =
  "flex h-16 items-center justify-between gap-2.5 lg:h-20 lg:gap-5";

const brandGroupStyles =
  "flex min-w-0 flex-1 items-center gap-1.5 lg:flex-none";

const brandLinkStyles =
  "inline-flex min-h-11 min-w-0 items-center gap-2.5 rounded-control pr-1";

const basketBadgeStyles =
  "flex size-10 shrink-0 items-center justify-center rounded-xl " +
  "bg-store-band text-store-primary ring-1 ring-store-primary/15";

const brandTitleStyles =
  "max-sm:line-clamp-2 max-sm:leading-tight sm:truncate font-heading text-lg font-extrabold tracking-tight sm:leading-tight " +
  "text-store-primary sm:text-xl lg:text-[22px]";

const taglineStyles =
  "hidden max-w-48 truncate text-[11px] leading-4 text-muted-foreground xl:block";

// Desktop navigation row with Fresh Green pill highlight on active link.
const desktopNavStyles = "hidden items-center lg:flex";
const navListStyles = "flex items-center gap-1";

const navItemStyles =
  "inline-flex min-h-9 items-center gap-1 rounded-lg px-3 py-1.5 text-sm " +
  "font-semibold text-foreground transition-colors duration-150 " +
  "hover:bg-store-band hover:text-store-primary";

const activeNavItemStyles =
  "bg-store-primary text-surface hover:bg-store-primary-hover hover:text-surface";

// Right-hand icons: search, wishlist and cart.
const iconsClusterStyles = "flex shrink-0 items-center gap-0.5 sm:gap-1";

const iconLinkStyles =
  "relative inline-flex size-11 items-center justify-center rounded-control " +
  "text-foreground transition-colors duration-150 hover:bg-store-band " +
  "hover:text-store-primary";

const orangeBadgeStyles =
  "absolute top-0.5 right-0.5 flex h-4.5 min-w-4.5 items-center justify-center " +
  "rounded-full bg-[#CE5F14] px-1 text-[11px] leading-none font-bold " +
  "text-surface tabular-nums ring-2 ring-surface";

const maxShownCount = 99;

function countLabel(
  name: string,
  count: number,
  singular: string,
  plural: string,
): string {
  if (count < 1) {
    return `${name}, empty`;
  }
  if (count === 1) {
    return `${name}, 1 ${singular}`;
  }
  return `${name}, ${count} ${plural}`;
}

/** Styles multi-word grocery store names in Fresh Green + warm Orange accent. */
function FreshWordmark({ name }: { name: string }) {
  const words = name.trim().split(/\s+/);
  if (words.length <= 1) {
    return <span className={brandTitleStyles}>{name}</span>;
  }
  const lastWord = words[words.length - 1];
  const firstWords = words.slice(0, -1).join(" ");

  return (
    <span className={brandTitleStyles}>
      {firstWords} <span className="text-[#CE5F14]">{lastWord}</span>
    </span>
  );
}

export function FreshHeader({
  store,
  categories,
  tagline,
  announcement,
  whatsAppHref,
}: FreshHeaderProps) {
  const pathname = usePathname();
  const cart = useCart(store.slug);
  const wishlist = useWishlist(store.slug);

  const [homeLink, shopLink, ...otherLinks] = storeMenuLinks(store);
  const searchHref = storeSearchHref(store);
  const showAnnouncementBar =
    announcement !== undefined || whatsAppHref !== undefined;

  function renderNavLink(link: { label: string; href: string }) {
    const isCurrent = isCurrentLink(store, pathname, link.href);
    const classes = isCurrent
      ? `${navItemStyles} ${activeNavItemStyles}`
      : navItemStyles;

    return (
      <li key={link.href}>
        <Link
          href={link.href}
          aria-current={isCurrent ? "page" : undefined}
          className={classes}
        >
          {link.label}
        </Link>
      </li>
    );
  }

  const wishlistBadge =
    wishlist.count > maxShownCount
      ? `${maxShownCount}+`
      : String(wishlist.count);
  const cartBadge =
    cart.itemCount > maxShownCount
      ? `${maxShownCount}+`
      : String(cart.itemCount);

  return (
    <header className={headerWrapStyles}>
      {showAnnouncementBar && (
        <StoreAnnouncementBar
          message={announcement}
          whatsAppHref={whatsAppHref}
        />
      )}

      <div className={navSurfaceStyles}>
        <StoreContainer>
          <div className={topRowStyles}>
            {/* Left: Mobile drawer + the store's logo and name */}
            <div className={brandGroupStyles}>
              <StorePhoneMenu store={store} categories={categories} />

              <Link href={storefrontHref(store)} className={brandLinkStyles}>
                {store.logoSrc !== undefined ? (
                  <Avatar
                    name={store.name}
                    src={store.logoSrc}
                    size="md"
                    decorative
                  />
                ) : (
                  <span aria-hidden="true" className={basketBadgeStyles}>
                    <ShoppingBasket className="size-5 text-[#CE5F14]" />
                  </span>
                )}
                <span className="flex min-w-0 flex-col">
                  <FreshWordmark name={store.name} />
                  {tagline !== undefined && (
                    <span className={taglineStyles}>{tagline}</span>
                  )}
                </span>
              </Link>
            </div>

            {/* Center: Home, Shop, Categories, About, Contact */}
            <nav
              aria-label={`${store.name} main navigation`}
              className={desktopNavStyles}
            >
              <ul role="list" className={navListStyles}>
                {homeLink !== undefined && renderNavLink(homeLink)}
                {shopLink !== undefined && renderNavLink(shopLink)}

                {categories.length > 0 && (
                  <li>
                    <StoreCategoriesMenu
                      store={store}
                      categories={categories}
                      templateId="fresh"
                      label="Categories"
                      buttonStyles={navItemStyles}
                      currentStyles={activeNavItemStyles}
                    />
                  </li>
                )}

                {otherLinks.map((link) => renderNavLink(link))}
              </ul>
            </nav>

            <div className={iconsClusterStyles}>
              <NavbarSearch
                searchHref={searchHref}
                label={`Search ${store.name}`}
                className={iconLinkStyles}
              />

              <Link
                href={storeWishlistHref(store)}
                aria-label={countLabel(
                  "Wishlist",
                  wishlist.count,
                  "item",
                  "items",
                )}
                className={iconLinkStyles}
              >
                <Heart aria-hidden="true" className="size-5.5" />
                {wishlist.count > 0 && (
                  <span aria-hidden="true" className={orangeBadgeStyles}>
                    {wishlistBadge}
                  </span>
                )}
              </Link>

              <Link
                href={storefrontCartHref(store)}
                aria-label={countLabel(
                  "Cart",
                  cart.itemCount,
                  "item",
                  "items",
                )}
                className={iconLinkStyles}
              >
                <ShoppingCart aria-hidden="true" className="size-5.5" />
                {cart.itemCount > 0 && (
                  <span aria-hidden="true" className={orangeBadgeStyles}>
                    {cartBadge}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </StoreContainer>
      </div>
    </header>
  );
}
