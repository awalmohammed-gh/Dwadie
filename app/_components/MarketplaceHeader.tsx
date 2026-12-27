"use client";

// The marketplace header, sticky at the top of the homepage, the catalog, the
// product pages, the cart and Favorites. As in the owner's design (17.42):
//
//   top strip     cream: the delivery location on the left, help on the right
//   main row      dark green: logo, search, account, favorites and cart
//   children      what the page puts under it, usually the menu row
//
// Phones have only the logo with help beside it, and the search on a line of
// its own (17.52). The rest is in the bar at the bottom of the screen
// (MobileBottomNavigation).
//
// The search: a page can pass its own (with suggestions, wired to its own
// results) as `search`. Without one, a plain form sends the words and the
// category to /marketplace.

import { useState, type FormEvent, type ReactNode } from "react";
import Form from "next/form";
import Link from "next/link";
import { Heart, Search, ShoppingBag, ShoppingCart, User } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { PageContainer } from "@/components/layout/PageContainer";
import { cartPageHref, favoritesPageHref, ghanaLocations, marketplacePageHref } from "@/lib/marketplace";
import type { HomeCategoryId } from "@/lib/types";
import { DeliveryLocationPicker } from "./DeliveryLocationPicker";
import { SearchCategoryMenu } from "./SearchCategoryMenu";

type MarketplaceHeaderProps = {
  selectedLocation: string;
  onLocationChange: (location: string) => void;
  /** Items in the cart, for its count. */
  bagCount: number;
  /** What "Cart" does on tablets. From 1024px it is a link to /cart. */
  onOpenBag: () => void;
  /** The places in the location menu. Defaults to the usual Ghana list. */
  locations?: readonly string[];
  /** The page's own search field, in place of the plain form. */
  search?: ReactNode;
  /** Shown under the header's rows, inside the sticky header. */
  children?: ReactNode;
};

// Always in view (z-40: above the page, below dialogs). On a phone held
// sideways it scrolls away with the page, as the screen is so short.
const headerStyles = "sticky top-0 z-40 bg-forest pt-[env(safe-area-inset-top)] max-md:landscape:relative";

// ── Top strip styles ─────────────────────────────────────────

const stripRowStyles =
  "flex min-h-9 items-center justify-between gap-3 text-xs whitespace-nowrap text-foreground";
const stripLinkStyles = "rounded-xs hover:text-forest hover:underline";

// Help and Contact us beside the logo, on phones.
const phoneLinkStyles =
  "inline-flex min-h-11 items-center rounded-xs text-[13px] font-medium text-surface " +
  "hover:underline focus-visible:outline-gold";

// ── Main row styles ──────────────────────────────────────────

// Below 768px the row wraps, and the search (order-last, full width) drops
// to its own line. From 768px it is one row that never wraps.
const mainRowStyles =
  "flex flex-wrap items-center justify-between gap-x-3 gap-y-1 pt-1.5 pb-3 " +
  "md:flex-nowrap md:gap-x-6 md:py-3.5 xl:gap-x-10";

// The bag sits on the logo link's own left padding, so it is part of the link.
const logoAreaStyles = "relative shrink-0 text-surface";
const logoBagStyles =
  "pointer-events-none absolute top-1/2 left-0 size-7 -translate-y-1/2 lg:size-8";
const taglineStyles =
  "pointer-events-none absolute bottom-0 left-9 hidden text-[10px] whitespace-nowrap text-surface/85 lg:left-10.5 lg:block";

// Where the search sits: last and full width below 768px; from 768px back
// in its place, filling the space between the logo and the links.
const searchPlacement = "order-last min-w-0 basis-full md:order-0 md:flex-1";

// The plain search form: one white 44px bar. The whole bar shows the focus
// outline (focus-within), so the field inside has none.
const searchFormStyles =
  `${searchPlacement} flex items-center rounded-lg bg-surface ` +
  "focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-gold";

// The field. 16px text on phones stops iPhones zooming in; 14px from 768px.
const searchFieldStyles =
  "h-11 min-w-0 flex-1 bg-transparent px-4 text-ellipsis " +
  "text-base text-foreground placeholder:text-muted-foreground md:text-sm " +
  "focus-visible:outline-none";

// The yellow button. Its keyboard outline is dark green and drawn inside.
const searchButtonStyles =
  "grid h-11 w-13 shrink-0 place-items-center rounded-r-lg bg-gold text-forest " +
  "hover:bg-gold-hover focus-visible:-outline-offset-4 focus-visible:outline-forest";

// Account, Favorites and Cart: an icon in a 44px square on tablets, two lines
// of words from 1024px. Only the cart keeps its icon.
const actionStyles =
  "relative flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-lg text-left " +
  "text-sm leading-tight font-bold text-surface hover:text-gold focus-visible:outline-gold";
const smallLineStyles = "block text-xs font-normal text-surface/90";

// The count, over the cart's top right corner.
const bagCountStyles =
  "absolute -top-2 -right-2 grid h-4.5 min-w-4.5 place-items-center rounded-full px-1 " +
  "bg-gold text-[11px] font-extrabold text-forest";

// The plain form sends nothing when the field is empty or only spaces, so
// an empty search never opens the catalog. (`required` alone lets spaces through.)
function stopEmptySearch(event: FormEvent<HTMLFormElement>) {
  const query = new FormData(event.currentTarget).get("q");
  if (typeof query !== "string" || query.trim() === "") {
    event.preventDefault();
  }
}

/** The plain search form, for pages without a search of their own. */
function PlainSearch() {
  const [category, setCategory] = useState<HomeCategoryId>("All");

  return (
    <Form action={marketplacePageHref} role="search" onSubmit={stopEmptySearch} className={searchFormStyles}>
      {/* Without a name it is not sent, so "All Categories" stays out of the address. */}
      <SearchCategoryMenu
        value={category}
        onChange={setCategory}
        name={category === "All" ? undefined : "category"}
      />
      <input
        type="search"
        name="q"
        aria-label="Search marketplace"
        placeholder="Search products, stores and categories..."
        enterKeyHint="search"
        autoComplete="off"
        required
        className={searchFieldStyles}
      />
      <button type="submit" aria-label="Search" className={searchButtonStyles}>
        <Search aria-hidden="true" className="size-5" />
      </button>
    </Form>
  );
}

export function MarketplaceHeader({
  selectedLocation,
  onLocationChange,
  bagCount,
  onOpenBag,
  locations = ghanaLocations,
  search,
  children,
}: MarketplaceHeaderProps) {
  // The visible word "Cart" comes first, so voice control finds it.
  let bagLabel = "Cart, empty";
  if (bagCount === 1) {
    bagLabel = "Cart, 1 item";
  } else if (bagCount > 1) {
    bagLabel = `Cart, ${bagCount} items`;
  }
  const bagIcon = (
    <span className="relative">
      <ShoppingCart aria-hidden="true" className="size-6 lg:size-7" />
      <span className={bagCountStyles}>{bagCount}</span>
    </span>
  );

  let searchArea = <PlainSearch />;
  if (search) {
    searchArea = <div className={searchPlacement}>{search}</div>;
  }

  return (
    <header className={headerStyles}>
      {/* relative z-30: the location menu opens over the rows below. */}
      <div className="relative z-30 bg-cream max-md:hidden">
        <PageContainer className={stripRowStyles}>
          <DeliveryLocationPicker
            selectedLocation={selectedLocation}
            onLocationChange={onLocationChange}
            locations={locations}
          />
          <div className="flex items-center gap-6">
            <Link href="/help" className={stripLinkStyles}>Help</Link>
            <Link href="/contact" className={stripLinkStyles}>Contact us</Link>
            <span>Prices in GH₵</span>
          </div>
        </PageContainer>
      </div>

      {/* relative z-20: search suggestions open over the menu row. */}
      <div className="relative z-20">
        <PageContainer className={mainRowStyles}>
          <div className={logoAreaStyles}>
            <Logo colour="white" className="pl-9 lg:pb-3 lg:pl-10.5" />
            <ShoppingBag aria-hidden="true" className={logoBagStyles} />
            <span className={taglineStyles}>Shop local. Grow together.</span>
          </div>

          {searchArea}

          <div className="flex items-center gap-4.5 md:hidden">
            <Link href="/help" className={phoneLinkStyles}>Help</Link>
            <Link href="/contact" className={phoneLinkStyles}>Contact us</Link>
          </div>

          <div className="flex shrink-0 items-center gap-1 max-md:hidden lg:gap-6 xl:gap-8">
            <Link href="/sign-in" className={actionStyles}>
              <User aria-hidden="true" className="size-6 lg:hidden" />
              <span className="sr-only lg:not-sr-only">
                <span className={smallLineStyles}>Hello, sign in</span> Account
              </span>
            </Link>
            <Link href={favoritesPageHref} aria-label="Favorites" className={actionStyles}>
              <Heart aria-hidden="true" className="size-6 lg:hidden" />
              <span className="hidden lg:block">
                <span className={smallLineStyles}>Your saved</span> Favorites
              </span>
            </Link>
            {/* Tablets: a button that opens the cart window. From 1024px: a
                link to the cart page. */}
            <button
              type="button"
              onClick={onOpenBag}
              aria-label={bagLabel}
              className={`${actionStyles} lg:hidden`}
            >
              {bagIcon}
            </button>
            <Link href={cartPageHref} aria-label={bagLabel} className={`${actionStyles} max-lg:hidden`}>
              {bagIcon}
              <span className="ml-1.5">Cart</span>
            </Link>
          </div>
        </PageContainer>
      </div>
      {children}
    </header>
  );
}
