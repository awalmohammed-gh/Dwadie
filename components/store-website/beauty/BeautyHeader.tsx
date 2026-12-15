"use client";

import { useEffect, useId, useRef, useState, type FocusEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Flower2, Heart, Search, ShoppingCart } from "lucide-react";
import { useCart } from "@/components/cart/useCart";
import { StoreAnnouncementBar } from "@/components/store-website/StoreAnnouncementBar";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { StorePhoneMenu } from "@/components/store-website/StorePhoneMenu";
import { useWishlist } from "@/components/store-website/useWishlist";
import { Avatar } from "@/components/ui/Avatar";
import {
  isCurrentLink,
  storeCollectionsHref,
  storeMenuLinks,
  storeSearchHref,
  storeWishlistHref,
} from "@/lib/store-website";
import { storefrontCartHref, storefrontHref } from "@/lib/storefront";
import type { StoreCategoryLink, StorefrontStore } from "@/lib/types";

// Template 4 (Beauty) Phase 1: Minimal, elegant header and navigation.
//
// Built for skincare, cosmetics, haircare, fragrance and beauty brands:
//   - Soft Cream (`bg-store-page`, #FFF8F4) sticky navigation with a gentle
//     bottom border and an optional top promotional announcement bar.
//   - Prominent vendor logo (or delicate dusty-rose botanical flower mark)
//     beside a Fraunces serif store wordmark in Charcoal (#292529).
//   - Centered navigation links (Home, Shop, Collections, About, Contact)
//     with a dusty-rose/plum active underline.
//   - Subtle vertical divider before Search, Wishlist and Cart outline icons
//     on the right, plus the responsive mobile drawer menu below 1024px.

type BeautyHeaderProps = {
  store: StorefrontStore;
  categories: StoreCategoryLink[];
  announcement?: string;
  whatsAppHref?: string;
};

// ── Styles ───────────────────────────────────────────────────

const headerWrapperStyles = "sticky top-0 z-40 bg-store-page";
const barStyles = "border-b border-border/75 bg-store-page/95 backdrop-blur-xs";

const rowStyles =
  "flex h-16 items-center justify-between gap-3 lg:h-20 lg:gap-8";

const brandGroupStyles =
  "flex min-w-0 flex-1 items-center gap-2 lg:flex-none";

const brandLinkStyles =
  "inline-flex min-h-11 min-w-0 items-center gap-2.5 rounded-sm pr-1";

const petalMarkStyles =
  "flex size-9 shrink-0 items-center justify-center rounded-full " +
  "bg-store-band text-[#9E5A63]";

const wordmarkStyles =
  "truncate font-heading text-xl font-bold tracking-[-0.01em] " +
  "text-[#292529] sm:text-2xl lg:text-[26px]";

const desktopNavStyles = "hidden flex-1 justify-center lg:flex";
const navListStyles = "flex items-center gap-3 xl:gap-5";

const navItemStyles =
  "relative inline-flex min-h-11 items-center gap-1 px-2 text-[14.5px] " +
  "font-medium text-[#292529] transition-colors duration-150 " +
  "hover:text-store-primary";

const activeNavItemStyles =
  "text-store-primary after:absolute after:inset-x-2 after:bottom-2 " +
  "after:h-0.5 after:rounded-full after:bg-[#B06D74]";

const dropdownStyles =
  "absolute top-full left-0 z-50 mt-1.5 w-60 rounded-2xl border border-border " +
  "bg-surface p-2 shadow-[0_16px_34px_-14px_rgb(99_56_73/0.2)]";

const dropdownItemStyles =
  "flex min-h-10 items-center justify-between gap-3 rounded-xl px-3 " +
  "text-sm text-[#292529] transition-colors duration-150 " +
  "hover:bg-store-page hover:text-store-primary";

const dropdownCountStyles = "text-xs text-muted-foreground tabular-nums";

const rightClusterStyles = "flex shrink-0 items-center gap-1 sm:gap-2";
const dividerStyles = "mr-1 hidden h-5 w-px bg-border lg:block";

const iconLinkStyles =
  "relative inline-flex size-11 items-center justify-center rounded-full " +
  "text-[#292529] transition-colors duration-150 hover:bg-store-band " +
  "hover:text-store-primary";

const badgeStyles =
  "absolute top-1 right-0.5 flex h-4.5 min-w-4.5 items-center justify-center " +
  "rounded-full bg-store-primary px-1 text-[10px] leading-none font-semibold " +
  "text-surface tabular-nums ring-2 ring-store-page";

const maxBadge = 99;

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

export function BeautyHeader({
  store,
  categories,
  announcement,
  whatsAppHref,
}: BeautyHeaderProps) {
  const pathname = usePathname();
  const cart = useCart(store.slug);
  const wishlist = useWishlist(store.slug);

  const [collectionsOpen, setCollectionsOpen] = useState(false);
  const panelId = useId();
  const wrapperRef = useRef<HTMLLIElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const [homeLink, shopLink, ...otherLinks] = storeMenuLinks(store);
  const collectionsCurrent = isCurrentLink(
    store,
    pathname,
    storeCollectionsHref(store),
  );
  const showAnnouncementBar =
    announcement !== undefined || whatsAppHref !== undefined;

  useEffect(() => {
    if (!collectionsOpen) {
      return;
    }

    function handlePointerDown(event: PointerEvent) {
      if (
        wrapperRef.current !== null &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setCollectionsOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setCollectionsOpen(false);
        buttonRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [collectionsOpen]);

  function handleBlur(event: FocusEvent<HTMLLIElement>) {
    const nextFocused = event.relatedTarget as Node | null;
    if (nextFocused === null || !event.currentTarget.contains(nextFocused)) {
      setCollectionsOpen(false);
    }
  }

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

  return (
    <header className={headerWrapperStyles}>
      {showAnnouncementBar && (
        <StoreAnnouncementBar
          message={announcement}
          whatsAppHref={whatsAppHref}
        />
      )}

      <div className={barStyles}>
        <StoreContainer>
          <div className={rowStyles}>
            {/* Left: Responsive mobile drawer + prominent beauty logo/wordmark */}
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
                  <span aria-hidden="true" className={petalMarkStyles}>
                    <Flower2 strokeWidth={1.75} className="size-5" />
                  </span>
                )}
                <span className={wordmarkStyles}>{store.name}</span>
              </Link>
            </div>

            {/* Center: Home, Shop, Collections, About, Contact */}
            <nav
              aria-label={`${store.name} main navigation`}
              className={desktopNavStyles}
            >
              <ul role="list" className={navListStyles}>
                {homeLink !== undefined && renderNavLink(homeLink)}
                {shopLink !== undefined && renderNavLink(shopLink)}

                {categories.length > 0 && (
                  <li
                    ref={wrapperRef}
                    className="relative"
                    onBlur={handleBlur}
                  >
                    <button
                      ref={buttonRef}
                      type="button"
                      aria-expanded={collectionsOpen}
                      aria-controls={panelId}
                      onClick={() => setCollectionsOpen(!collectionsOpen)}
                      className={
                        collectionsCurrent
                          ? `${navItemStyles} ${activeNavItemStyles}`
                          : navItemStyles
                      }
                    >
                      Collections
                      <ChevronDown
                        aria-hidden="true"
                        strokeWidth={1.6}
                        className={
                          collectionsOpen
                            ? "size-3.5 rotate-180 transition-transform duration-150"
                            : "size-3.5 transition-transform duration-150"
                        }
                      />
                    </button>

                    <div
                      id={panelId}
                      hidden={!collectionsOpen}
                      className={dropdownStyles}
                    >
                      <ul role="list">
                        {categories.map((category) => (
                          <li key={category.slug}>
                            <Link
                              href={category.href}
                              onClick={() => setCollectionsOpen(false)}
                              className={dropdownItemStyles}
                            >
                              <span>{category.name}</span>
                              <span className={dropdownCountStyles}>
                                {category.productCount}
                                <span className="sr-only"> products</span>
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>

                      {shopLink !== undefined && (
                        <div className="mt-1.5 border-t border-border pt-1.5">
                          <Link
                            href={shopLink.href}
                            onClick={() => setCollectionsOpen(false)}
                            className={dropdownItemStyles}
                          >
                            Shop all essentials
                          </Link>
                        </div>
                      )}
                    </div>
                  </li>
                )}

                {otherLinks.map((link) => renderNavLink(link))}
              </ul>
            </nav>

            {/* Right: Vertical divider + Search, Wishlist and Cart */}
            <div className={rightClusterStyles}>
              <div aria-hidden="true" className={dividerStyles} />

              <Link
                href={storeSearchHref(store)}
                aria-label={`Search ${store.name}`}
                className={iconLinkStyles}
              >
                <Search
                  aria-hidden="true"
                  strokeWidth={1.6}
                  className="size-5"
                />
              </Link>

              <Link
                href={storeWishlistHref(store)}
                aria-label={countLabel(
                  "Wishlist",
                  wishlist.count,
                  "product",
                  "products",
                )}
                className={iconLinkStyles}
              >
                <Heart
                  aria-hidden="true"
                  strokeWidth={1.6}
                  className="size-5"
                />
                {wishlist.count > 0 && (
                  <span aria-hidden="true" className={badgeStyles}>
                    {wishlist.count > maxBadge
                      ? `${maxBadge}+`
                      : String(wishlist.count)}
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
                <ShoppingCart
                  aria-hidden="true"
                  strokeWidth={1.6}
                  className="size-5"
                />
                {cart.itemCount > 0 && (
                  <span aria-hidden="true" className={badgeStyles}>
                    {cart.itemCount > maxBadge
                      ? `${maxBadge}+`
                      : String(cart.itemCount)}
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
