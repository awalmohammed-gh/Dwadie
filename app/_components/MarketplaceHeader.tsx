"use client";

// The marketplace header, sticky at the top of the homepage, the catalog,
// the product pages and Favorites. Three bands:
//
//   top strip     sand: the delivery location on the left, help and vendor
//                 links on the right
//   main row      logo, delivery location, search, account, favorites and
//                 cart. Below 768px the search drops to its own line
//   children      what the page puts under it, usually the category bar
//
// The search: a page can pass its own (with suggestions, wired to its own
// results) as `search`. Without one, a plain form sends the words to
// /marketplace?q=... .

import type { FormEvent, ReactNode } from "react";
import Form from "next/form";
import Link from "next/link";
import { Heart, Search, ShieldCheck, ShoppingCart, Star, User } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { PageContainer } from "@/components/layout/PageContainer";
import {
  favoritesPageHref,
  ghanaLocations,
  marketplacePageHref,
  startSellingPageHref,
} from "@/lib/marketplace";
import { DeliveryLocationPicker } from "./DeliveryLocationPicker";

type MarketplaceHeaderProps = {
  selectedLocation: string;
  onLocationChange: (location: string) => void;
  /** Items in the bag, for the count on the cart. */
  bagCount: number;
  onOpenBag: () => void;
  /** The places in the location menu. Defaults to the usual Ghana list. */
  locations?: readonly string[];
  /** The page's own search field, in place of the plain form. */
  search?: ReactNode;
  /** Shown under the header's rows, inside the sticky header. */
  children?: ReactNode;
};

// ── Top strip styles ─────────────────────────────────────────

const stripRowStyles =
  "flex min-h-8 items-center justify-between gap-3 " +
  "text-xs whitespace-nowrap text-foreground";

// "All of Ghana" and "Support Local Businesses": an icon and words, with a
// thin line before them. Only where there is room for them.
const stripNoteStyles = "hidden items-center gap-1.5 border-l border-primary/20 pl-4";

const stripLinkStyles = "rounded-xs hover:text-primary hover:underline";

// ── Main row styles ──────────────────────────────────────────

// Below 768px the row wraps, and the search (order-last, full width) drops
// to its own line. From 768px it is one row that never wraps.
const mainRowStyles =
  "flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 py-2 " +
  "md:flex-nowrap md:gap-x-5 lg:py-2.5 xl:gap-x-7";

// The delivery location in the main row, from 1024px, after a thin line.
const mainLocationStyles = "hidden shrink-0 border-l border-border pl-5 lg:block xl:pl-7";

// Where the search sits: last and full width below 768px; from 768px back
// in its place, filling the space between the logo and the buttons.
const searchPlacement = "order-last min-w-0 basis-full md:order-0 md:flex-1";

// The plain search form: one 44px bar with a light edge. The whole bar shows
// the focus outline (focus-within), so the field inside has none.
const searchFormStyles =
  `${searchPlacement} flex items-center rounded-lg ` +
  "border border-border bg-surface transition-colors hover:border-primary/60 " +
  "focus-within:outline-2 focus-within:-outline-offset-1 focus-within:outline-primary";

// The field. 16px text on phones stops iPhones zooming in; 14px from 768px.
const searchFieldStyles =
  "h-11 min-w-0 flex-1 bg-transparent px-3 text-ellipsis " +
  "text-base text-foreground placeholder:text-muted-foreground md:text-sm " +
  "focus-visible:outline-none";

// "Search": dark green inside the bar. Its keyboard outline is white and
// drawn inside, so it shows against the green.
const searchButtonStyles =
  "mr-1 h-9 shrink-0 rounded-md bg-forest px-4 lg:px-5 " +
  "text-sm font-bold text-surface hover:bg-primary-hover " +
  "focus-visible:-outline-offset-4 focus-visible:outline-surface";

// Favorites and Cart: an icon over a word. Phones show only the icon, in a
// 44px square.
const actionStyles =
  "relative flex min-h-11 min-w-11 flex-col items-center justify-center gap-0.5 rounded-lg " +
  "text-xs font-bold text-foreground hover:text-primary";
const actionLabelStyles = "hidden sm:block";

// Account: an icon beside "Account" and a second line from 1280px.
const accountStyles =
  "flex min-h-11 min-w-11 items-center justify-center gap-2.5 rounded-lg " +
  "text-xs font-bold text-foreground hover:text-primary";

// The count, over the cart's top right corner.
const bagCountStyles =
  "absolute -top-0.5 right-0 grid h-4.5 min-w-4.5 place-items-center rounded-full px-1 " +
  "bg-forest text-[11px] font-bold text-surface";

// The plain form sends nothing when the field is empty or only spaces, so
// an empty search never opens the catalog. (`required` alone lets spaces through.)
function stopEmptySearch(event: FormEvent<HTMLFormElement>) {
  const query = new FormData(event.currentTarget).get("q");
  if (typeof query !== "string" || query.trim() === "") {
    event.preventDefault();
  }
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
  // The visible word "Cart" comes first, so voice control finds the button.
  let bagLabel = "Cart. Open shopping bag";
  if (bagCount === 1) {
    bagLabel = "Cart. Open shopping bag (1 item)";
  } else if (bagCount > 1) {
    bagLabel = `Cart. Open shopping bag (${bagCount} items)`;
  }

  let searchArea = (
    <Form action={marketplacePageHref} role="search" onSubmit={stopEmptySearch} className={searchFormStyles}>
      <Search aria-hidden="true" className="ml-3.5 size-5 shrink-0 text-primary" />
      <input
        type="search"
        name="q"
        aria-label="Search marketplace"
        placeholder="Search for products, stores, and categories..."
        enterKeyHint="search"
        autoComplete="off"
        required
        className={searchFieldStyles}
      />
      <button type="submit" className={searchButtonStyles}>Search</button>
    </Form>
  );
  if (search) {
    searchArea = <div className={searchPlacement}>{search}</div>;
  }

  return (
    // z-40: above the page, below dialogs and the bag drawer.
    <header className="sticky top-0 z-40 border-b border-primary/10 bg-surface">
      {/* relative z-20: the location menu opens over the rows below. */}
      <div className="relative z-20 bg-sand">
        <PageContainer className={stripRowStyles}>
          <div className="flex items-center gap-4">
            <DeliveryLocationPicker
              selectedLocation={selectedLocation}
              onLocationChange={onLocationChange}
              locations={locations}
            />
            <span className={`${stripNoteStyles} md:flex`}>
              <ShieldCheck aria-hidden="true" className="size-4 text-primary" /> All of Ghana
            </span>
            <span className={`${stripNoteStyles} lg:flex`}>
              <Star aria-hidden="true" className="size-4 text-primary" /> Support Local Businesses
            </span>
          </div>
          <div className="flex items-center gap-3 sm:gap-5">
            <Link href="/help" className={stripLinkStyles}>Help Center</Link>
            <Link href={startSellingPageHref} className={`${stripLinkStyles} font-bold text-primary`}>
              Become a Vendor
            </Link>
            <Link href="/contact" className={`${stripLinkStyles} hidden sm:inline`}>Contact Us</Link>
          </div>
        </PageContainer>
      </div>

      <div className="relative z-10">
        <PageContainer className={mainRowStyles}>
          <Logo size="md" className="shrink-0" />

          <div className={mainLocationStyles}>
            <DeliveryLocationPicker
              selectedLocation={selectedLocation}
              onLocationChange={onLocationChange}
              locations={locations}
              stacked
            />
          </div>

          {searchArea}

          <div className="flex shrink-0 items-center gap-1 sm:gap-3 xl:gap-5">
            <Link href="/sign-in" className={accountStyles}>
              <User aria-hidden="true" className="size-5.5 text-primary" />
              <span className="sr-only xl:not-sr-only">
                <span className="block">Account</span>
                <span className="block font-normal text-muted-foreground">Sign in or register</span>
              </span>
            </Link>
            <Link href={favoritesPageHref} aria-label="Favorites" className={actionStyles}>
              <Heart aria-hidden="true" className="size-5.5 text-primary" />
              <span className={actionLabelStyles}>Favorites</span>
            </Link>
            <button type="button" onClick={onOpenBag} aria-label={bagLabel} className={actionStyles}>
              <ShoppingCart aria-hidden="true" className="size-5.5 text-primary" />
              <span className={actionLabelStyles}>Cart</span>
              <span className={bagCountStyles}>{bagCount}</span>
            </button>
          </div>
        </PageContainer>
      </div>
      {children}
    </header>
  );
}
