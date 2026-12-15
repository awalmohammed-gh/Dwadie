"use client";

import { useEffect, useId, useRef, useState, type FocusEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Heart, Search, ShoppingBag } from "lucide-react";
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

// Template 2 (Boutique) Phase 1: Header and navigation.
//
// Editorial, spacious navigation bar for clothing, sneakers, footwear,
// handbags, jewellery and fashion accessories:
//   - Warm Ivory (`bg-store-page`, #FAF8F5) sticky surface with a delicate
//     hairline border and an optional top announcement bar.
//   - Prominent Fraunces editorial serif wordmark in Burgundy (`text-store-action`,
//     #783143 by default) paired with the vendor's uploaded logo when present.
//   - Centered minimal navigation links (Home, Shop, Collections, About,
//     Contact) with a slim 1.5px Burgundy underline on the current page.
//   - Thin-outline (1.5px stroke) Search, Wishlist and Cart icons on the
//     right with live item count badges, plus the responsive mobile drawer
//     menu below 1024px.

type BoutiqueHeaderProps = {
  store: StorefrontStore;
  /** Active populated collections belonging to this fashion vendor. */
  categories: StoreCategoryLink[];
  /** Optional announcement message shown above the navigation bar. */
  announcement?: string;
  /** Direct WhatsApp chat link for the optional announcement bar. */
  whatsAppHref?: string;
};

// ── Styles ───────────────────────────────────────────────────

const headerWrapperStyles = "sticky top-0 z-40 bg-store-page";

const barStyles = "border-b border-border/80 bg-store-page/95 backdrop-blur-xs";

// Spacious 64px height on mobile, 80px on desktop.
const rowStyles = "flex h-16 items-center justify-between gap-3 lg:h-20 lg:gap-8";

const brandClusterStyles = "flex min-w-0 flex-1 items-center gap-2 lg:flex-none";

const brandLinkStyles =
  "inline-flex min-h-11 min-w-0 items-center gap-3 rounded-sm pr-1";

// Prominent editorial serif wordmark in Burgundy (or vendor primary override).
const wordmarkStyles =
  "truncate font-heading text-2xl font-bold tracking-[-0.01em] " +
  "text-store-action sm:text-[26px] lg:text-[28px]";

// Centered desktop navigation links.
const desktopNavStyles = "hidden flex-1 justify-center lg:flex";
const navListStyles = "flex items-center gap-3 xl:gap-5";

const navItemStyles =
  "relative inline-flex min-h-11 items-center gap-1 px-2 text-[14.5px] " +
  "font-normal tracking-[0.01em] text-foreground transition-colors duration-150 " +
  "hover:text-store-action";

// Slim 1.5px Burgundy underline matching the Boutique mockup.
const currentNavItemStyles =
  "font-medium text-store-action after:absolute after:inset-x-2 " +
  "after:bottom-2 after:h-[1.5px] after:bg-store-action";

// Collections dropdown card styled in Warm Ivory with soft border.
const dropdownPanelStyles =
  "absolute top-full left-0 z-50 mt-1.5 w-60 rounded-lg border border-border " +
  "bg-surface p-2 shadow-[0_16px_36px_-14px_rgb(32_32_32/0.18)]";

const dropdownLinkStyles =
  "flex min-h-10 items-center justify-between gap-3 rounded-md px-3 " +
  "text-sm text-foreground transition-colors duration-150 " +
  "hover:bg-store-page hover:text-store-action";

const dropdownCountStyles = "text-xs text-muted-foreground tabular-nums";
const dropdownFooterStyles = "mt-1.5 border-t border-border pt-1.5";

// Thin-outline right-hand shopping icon row.
const iconsRowStyles = "flex shrink-0 items-center gap-0.5 sm:gap-1.5";

const iconButtonStyles =
  "relative inline-flex size-11 items-center justify-center rounded-full " +
  "text-foreground transition-colors duration-150 hover:bg-store-band/50 " +
  "hover:text-store-action";

const badgeStyles =
  "absolute top-1 right-0.5 flex h-4.5 min-w-4.5 items-center justify-center " +
  "rounded-full bg-store-action px-1 text-[10px] leading-none font-semibold " +
  "text-surface tabular-nums ring-2 ring-store-page";

const maxBadgeCount = 99;

function formatCountLabel(
  label: string,
  count: number,
  singular: string,
  plural: string,
): string {
  if (count < 1) {
    return `${label}, empty`;
  }
  if (count === 1) {
    return `${label}, 1 ${singular}`;
  }
  return `${label}, ${count} ${plural}`;
}

export function BoutiqueHeader({
  store,
  categories,
  announcement,
  whatsAppHref,
}: BoutiqueHeaderProps) {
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

  // Close the Collections menu on outside click or Escape key press.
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
      ? `${navItemStyles} ${currentNavItemStyles}`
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

  const wishlistCountText =
    wishlist.count > maxBadgeCount
      ? `${maxBadgeCount}+`
      : String(wishlist.count);
  const cartCountText =
    cart.itemCount > maxBadgeCount
      ? `${maxBadgeCount}+`
      : String(cart.itemCount);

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
            {/* Left: Responsive mobile drawer + prominent editorial logo/wordmark */}
            <div className={brandClusterStyles}>
              <StorePhoneMenu store={store} categories={categories} />

              <Link href={storefrontHref(store)} className={brandLinkStyles}>
                {store.logoSrc !== undefined && (
                  <Avatar
                    name={store.name}
                    src={store.logoSrc}
                    size="md"
                    decorative
                  />
                )}
                <span className={wordmarkStyles}>{store.name}</span>
              </Link>
            </div>

            {/* Center: Minimal navigation links */}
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
                          ? `${navItemStyles} ${currentNavItemStyles}`
                          : navItemStyles
                      }
                    >
                      Collections
                      <ChevronDown
                        aria-hidden="true"
                        strokeWidth={1.5}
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
                      className={dropdownPanelStyles}
                    >
                      <ul role="list">
                        {categories.map((category) => (
                          <li key={category.slug}>
                            <Link
                              href={category.href}
                              onClick={() => setCollectionsOpen(false)}
                              className={dropdownLinkStyles}
                            >
                              <span>{category.name}</span>
                              <span className={dropdownCountStyles}>
                                {category.productCount}
                                <span className="sr-only"> pieces</span>
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>

                      {shopLink !== undefined && (
                        <div className={dropdownFooterStyles}>
                          <Link
                            href={shopLink.href}
                            onClick={() => setCollectionsOpen(false)}
                            className={dropdownLinkStyles}
                          >
                            Shop all pieces
                          </Link>
                        </div>
                      )}
                    </div>
                  </li>
                )}

                {otherLinks.map((link) => renderNavLink(link))}
              </ul>
            </nav>

            {/* Right: Thin-outline shopping icons (Search, Wishlist, Cart) */}
            <div className={iconsRowStyles}>
              <Link
                href={storeSearchHref(store)}
                aria-label={`Search ${store.name}`}
                className={iconButtonStyles}
              >
                <Search
                  aria-hidden="true"
                  strokeWidth={1.5}
                  className="size-5"
                />
              </Link>

              <Link
                href={storeWishlistHref(store)}
                aria-label={formatCountLabel(
                  "Wishlist",
                  wishlist.count,
                  "piece",
                  "pieces",
                )}
                className={iconButtonStyles}
              >
                <Heart
                  aria-hidden="true"
                  strokeWidth={1.5}
                  className="size-5"
                />
                {wishlist.count > 0 && (
                  <span aria-hidden="true" className={badgeStyles}>
                    {wishlistCountText}
                  </span>
                )}
              </Link>

              <Link
                href={storefrontCartHref(store)}
                aria-label={formatCountLabel(
                  "Cart",
                  cart.itemCount,
                  "item",
                  "items",
                )}
                className={iconButtonStyles}
              >
                <ShoppingBag
                  aria-hidden="true"
                  strokeWidth={1.5}
                  className="size-5"
                />
                {cart.itemCount > 0 && (
                  <span aria-hidden="true" className={badgeStyles}>
                    {cartCountText}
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
