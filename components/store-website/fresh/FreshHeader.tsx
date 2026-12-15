"use client";

import { useEffect, useId, useRef, useState, type FocusEvent } from "react";
import Form from "next/form";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Heart,
  Search,
  ShoppingBasket,
  ShoppingCart,
} from "lucide-react";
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

// Template 3 (Fresh) Phase 1: Header and navigation.
//
// Designed for supermarkets, grocery stores, produce sellers and food
// provision businesses where quick product discovery is essential:
//   - Optional delivery/pickup announcement bar above the header.
//   - Vendor logo (or cheerful green-and-orange basket mark) with bold
//     Plus Jakarta Sans store name and optional tagline.
//   - Prominent inline product search form so shoppers can immediately look
//     up groceries across large catalogues.
//   - Home, Shop, Categories (accessible vendor-category dropdown), About
//     and Contact links, with a Fresh Green pill highlight on the active page.
//   - Wishlist and Shopping Cart links with warm-orange live count badges,
//     plus the responsive mobile drawer menu below 1024px.

type FreshHeaderProps = {
  store: StorefrontStore;
  /** Active populated grocery categories belonging to this vendor. */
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
  "truncate font-heading text-lg leading-tight font-extrabold tracking-tight " +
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

// Categories dropdown panel.
const dropdownStyles =
  "absolute top-full left-0 z-50 mt-2 w-60 rounded-xl border border-border " +
  "bg-surface p-2 shadow-[0_14px_32px_-12px_rgb(23_100_59/0.22)]";

const dropdownItemStyles =
  "flex min-h-10 items-center justify-between gap-3 rounded-lg px-3 " +
  "text-sm font-medium text-foreground transition-colors duration-150 " +
  "hover:bg-store-band hover:text-store-primary";

const dropdownCountStyles =
  "rounded-full bg-store-band px-2 py-0.5 text-xs font-semibold " +
  "text-store-primary tabular-nums";

// Prominent inline product search form (desktop inline, compact bar on mobile).
const desktopSearchFormStyles =
  "hidden w-52 items-center xl:flex 2xl:w-64";

const mobileSearchRowStyles =
  "border-t border-border/70 bg-store-band/45 py-2 lg:hidden";

const searchInputWrapStyles = "relative w-full";
const searchIconStyles =
  "pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 " +
  "text-muted-foreground";

const searchInputStyles =
  "h-10 w-full rounded-full border border-border bg-store-band/65 pr-3 pl-9 " +
  "text-sm text-foreground placeholder:text-muted-foreground " +
  "focus:bg-surface focus-visible:outline-2 focus-visible:outline-store-primary";

// Right-hand icons (Search link on lg-to-xl, Wishlist and Cart with orange badge).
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

  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const panelId = useId();
  const wrapperRef = useRef<HTMLLIElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const [homeLink, shopLink, ...otherLinks] = storeMenuLinks(store);
  const categoriesCurrent = isCurrentLink(
    store,
    pathname,
    storeCollectionsHref(store),
  );
  const searchHref = storeSearchHref(store);
  const showAnnouncementBar =
    announcement !== undefined || whatsAppHref !== undefined;

  useEffect(() => {
    if (!categoriesOpen) {
      return;
    }

    function handlePointerDown(event: PointerEvent) {
      if (
        wrapperRef.current !== null &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setCategoriesOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setCategoriesOpen(false);
        buttonRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [categoriesOpen]);

  function handleBlur(event: FocusEvent<HTMLLIElement>) {
    const nextFocused = event.relatedTarget as Node | null;
    if (nextFocused === null || !event.currentTarget.contains(nextFocused)) {
      setCategoriesOpen(false);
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
            {/* Left: Mobile drawer + grocery store logo and name */}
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
                  <li
                    ref={wrapperRef}
                    className="relative"
                    onBlur={handleBlur}
                  >
                    <button
                      ref={buttonRef}
                      type="button"
                      aria-expanded={categoriesOpen}
                      aria-controls={panelId}
                      onClick={() => setCategoriesOpen(!categoriesOpen)}
                      className={
                        categoriesCurrent
                          ? `${navItemStyles} ${activeNavItemStyles}`
                          : navItemStyles
                      }
                    >
                      Categories
                      <ChevronDown
                        aria-hidden="true"
                        className={
                          categoriesOpen
                            ? "size-4 rotate-180 transition-transform duration-150"
                            : "size-4 transition-transform duration-150"
                        }
                      />
                    </button>

                    <div
                      id={panelId}
                      hidden={!categoriesOpen}
                      className={dropdownStyles}
                    >
                      <ul role="list">
                        {categories.map((category) => (
                          <li key={category.slug}>
                            <Link
                              href={category.href}
                              onClick={() => setCategoriesOpen(false)}
                              className={dropdownItemStyles}
                            >
                              <span>{category.name}</span>
                              <span className={dropdownCountStyles}>
                                {category.productCount}
                                <span className="sr-only"> items</span>
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>

                      {shopLink !== undefined && (
                        <div className="mt-1.5 border-t border-border pt-1.5">
                          <Link
                            href={shopLink.href}
                            onClick={() => setCategoriesOpen(false)}
                            className={dropdownItemStyles}
                          >
                            All groceries
                          </Link>
                        </div>
                      )}
                    </div>
                  </li>
                )}

                {otherLinks.map((link) => renderNavLink(link))}
              </ul>
            </nav>

            {/* Prominent inline desktop search + Wishlist and Cart icons */}
            <div className="flex shrink-0 items-center gap-2">
              <Form
                action={searchHref}
                role="search"
                className={desktopSearchFormStyles}
              >
                <label htmlFor="fresh-desktop-search" className="sr-only">
                  Search products in {store.name}
                </label>
                <div className={searchInputWrapStyles}>
                  <Search aria-hidden="true" className={searchIconStyles} />
                  <input
                    id="fresh-desktop-search"
                    type="search"
                    name="q"
                    placeholder="Search groceries..."
                    autoComplete="off"
                    className={searchInputStyles}
                  />
                </div>
              </Form>

              <div className={iconsClusterStyles}>
                <Link
                  href={searchHref}
                  aria-label={`Search ${store.name}`}
                  className={`${iconLinkStyles} hidden lg:inline-flex xl:hidden`}
                >
                  <Search aria-hidden="true" className="size-5" />
                </Link>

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
          </div>
        </StoreContainer>

        {/* Prominent quick-discovery search bar below header on phones & tablets */}
        <div className={mobileSearchRowStyles}>
          <StoreContainer>
            <Form action={searchHref} role="search">
              <label htmlFor="fresh-mobile-search" className="sr-only">
                Search products in {store.name}
              </label>
              <div className={searchInputWrapStyles}>
                <Search aria-hidden="true" className={searchIconStyles} />
                <input
                  id="fresh-mobile-search"
                  type="search"
                  name="q"
                  placeholder={`Search ${store.name}...`}
                  autoComplete="off"
                  className={`${searchInputStyles} bg-surface`}
                />
              </div>
            </Form>
          </StoreContainer>
        </div>
      </div>
    </header>
  );
}
