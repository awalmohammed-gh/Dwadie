"use client";

// The marketplace header, sticky at the top of the homepage, the catalog and
// product pages. Three bands:
//
//   top strip     "Deliver to" location picker on the left; "Help Center"
//                 and "Become a Vendor" on the right
//   main row      logo, search, bag and account. Below 768px the search
//                 drops to its own full width line under the others
//   children      what the page puts under it, usually the category bar
//
// The search: a page can pass its own (with suggestions, wired to its own
// results) as `search`. Without one, a plain form sends the words to
// /marketplace?q=... .

import { useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
import Form from "next/form";
import Link from "next/link";
import { ChevronDown, Globe2, MapPin, Search, ShoppingCart, User } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { PageContainer } from "@/components/layout/PageContainer";
import { ghanaLocations, marketplacePageHref, startSellingPageHref } from "@/lib/marketplace";

type MarketplaceHeaderProps = {
  selectedLocation: string;
  onLocationChange: (location: string) => void;
  /** Items in the bag, for the red count on the bag button. */
  bagCount: number;
  onOpenBag: () => void;
  /** The places in the location menu. Defaults to the usual Ghana list. */
  locations?: readonly string[];
  /** The page's own search field, in place of the plain form. */
  search?: ReactNode;
  /** Shown under the header's rows, inside the sticky header. */
  children?: ReactNode;
};

// ── Styles ───────────────────────────────────────────────────

// The main row: logo, search, bag and account.
// Below 768px it wraps, and the search (order-last, full width) drops to
// its own line. From 768px it is one row that never wraps.
const mainRowStyles =
  "flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 py-2 " +
  "md:flex-nowrap lg:gap-9";

// Where the search sits: last and full width below 768px; from 768px back
// in its place between the logo and buttons, centred, at most 672px wide.
const searchPlacement =
  "order-last min-w-0 basis-full " +
  "md:order-0 md:mx-auto md:max-w-2xl md:flex-1";

// The plain search form: one 40px bar with a light edge. The whole bar shows
// the focus outline (focus-within), so the field inside has none.
const searchFormStyles =
  `${searchPlacement} flex items-center rounded-xl ` +
  "border border-border bg-[#fbfaf7] transition-colors " +
  "hover:border-primary/60 hover:bg-surface " +
  "focus-within:bg-surface focus-within:outline-2 focus-within:-outline-offset-1 focus-within:outline-primary";

// The field: transparent so the bar shows. 16px text on phones stops
// iPhones zooming in; 14px from 768px.
const searchFieldStyles =
  "h-10 min-w-0 flex-1 rounded-l-xl bg-transparent px-3.5 " +
  "text-base text-foreground placeholder:text-muted-foreground md:text-sm " +
  "focus-visible:outline-none";

// The green search button with a white icon. Its keyboard outline is white
// and drawn inside, so it shows against the green.
const searchButtonStyles =
  "grid h-10 w-12 shrink-0 place-items-center rounded-xl bg-primary text-surface hover:bg-primary-hover " +
  "focus-visible:-outline-offset-4 focus-visible:outline-surface";

// The bag and account buttons: 40px tall, round, a light edge on cream.
const roundButtonColours = "border border-border bg-[#fbfaf7] text-primary hover:bg-primary-soft";
const bagButtonStyles = `relative grid size-10 place-items-center rounded-full ${roundButtonColours}`;
const accountLinkStyles =
  `inline-flex min-h-10 items-center gap-1.5 rounded-full px-2.5 text-sm font-bold sm:px-3 ${roundButtonColours}`;

// The red count on the bag, over its top right corner.
const bagCountStyles =
  "absolute -top-0.5 -right-0.5 grid size-4.5 place-items-center rounded-full " +
  "bg-error text-[10px] font-bold text-surface";

// The location menu: a 176px white card under the button, scrolling if
// it is taller than 60% of the screen.
const locationMenuStyles =
  "absolute top-full left-0 z-40 mt-1 max-h-[60dvh] w-44 overflow-y-auto " +
  "rounded-xl border border-border bg-surface p-1.5 shadow-lg";
const locationOptionStyles = "flex min-h-9 w-full items-center rounded-lg px-3 text-left text-xs hover:bg-muted";
const chosenLocationStyles = "bg-primary-soft font-semibold text-primary";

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
  let bagLabel = "Open shopping bag";
  if (bagCount === 1) {
    bagLabel = "Open shopping bag (1 item)";
  } else if (bagCount > 1) {
    bagLabel = `Open shopping bag (${bagCount} items)`;
  }

  let searchArea = (
    <Form action={marketplacePageHref} role="search" onSubmit={stopEmptySearch} className={searchFormStyles}>
      <input
        type="search"
        name="q"
        aria-label="Search marketplace"
        placeholder="Search for products, stores…"
        enterKeyHint="search"
        autoComplete="off"
        required
        className={searchFieldStyles}
      />
      <button type="submit" aria-label="Submit marketplace search" className={searchButtonStyles}>
        <Search aria-hidden="true" className="size-5" />
      </button>
    </Form>
  );
  if (search) {
    searchArea = <div className={searchPlacement}>{search}</div>;
  }

  return (
    // z-40: above the page, below dialogs and the bag drawer.
    <header className="sticky top-0 z-40 border-b border-primary/10 bg-surface">
      {/* relative z-10: the location menu opens over the main row below. */}
      <div className="relative z-10 bg-[#faf4e9]">
        <PageContainer className="flex min-h-7 items-center justify-between gap-3 text-[11px] text-foreground">
          <LocationPicker selectedLocation={selectedLocation} onLocationChange={onLocationChange} locations={locations} />
          <div className="flex items-center gap-2.5 whitespace-nowrap">
            <Link href={`${startSellingPageHref}#faq`} className="hover:text-primary hover:underline">Help Center</Link>
            <Link href={startSellingPageHref} className="border-l border-border pl-2.5 font-bold text-primary hover:underline">Become a Vendor</Link>
          </div>
        </PageContainer>
      </div>

      <PageContainer className={mainRowStyles}>
        {/* 24px on phones (max-sm), so the logo, bag and account fit one row. */}
        <Logo size="md" className="shrink-0 max-sm:text-[1.5rem]" />

        {searchArea}

        <div className="flex shrink-0 items-center gap-2.5">
          <button type="button" onClick={onOpenBag} aria-label={bagLabel} className={bagButtonStyles}>
            <ShoppingCart aria-hidden="true" className="size-5" />
            {bagCount > 0 && <span className={bagCountStyles}>{bagCount}</span>}
          </button>
          <Link href="/sign-in" aria-label="Sign in to your account" className={accountLinkStyles}>
            <User aria-hidden="true" className="size-4.5" />
            {/* Only the icon on phones. */}
            <span className="hidden sm:inline">Account</span>
          </Link>
        </div>
      </PageContainer>
      {children}
    </header>
  );
}

type LocationPickerProps = {
  selectedLocation: string;
  onLocationChange: (location: string) => void;
  locations: readonly string[];
};

// "Deliver to All of Ghana" with a menu of places.
function LocationPicker({ selectedLocation, onLocationChange, locations }: LocationPickerProps) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);

  // Escape closes the menu and puts focus back on its button.
  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape" && open) {
      event.preventDefault();
      setOpen(false);
      trigger.current?.focus();
    }
  }

  function chooseLocation(location: string) {
    onLocationChange(location);
    setOpen(false);
    trigger.current?.focus();
  }

  return (
    <div className="relative" onKeyDown={handleKeyDown}>
      <button
        ref={trigger}
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="inline-flex min-h-7 items-center gap-1 rounded-sm whitespace-nowrap text-primary hover:underline sm:gap-1.5"
      >
        <MapPin aria-hidden="true" className="size-3.5 shrink-0" />
        {/* Below 360px "Deliver to" is only read out, to leave room for the place. */}
        <span className="mr-1 text-foreground max-[359px]:sr-only">Deliver to</span>
        <Globe2 aria-hidden="true" className="hidden size-3 sm:block" />
        {/* A long place name is cut short with "…" on phones. */}
        <span className="max-w-28 truncate font-bold sm:max-w-none">{selectedLocation}</span>
        <ChevronDown aria-hidden="true" className="size-3 shrink-0" />
      </button>
      {open && (
        <>
          {/* A see-through layer over the page: a tap anywhere else closes the menu. */}
          <div aria-hidden="true" onClick={() => setOpen(false)} className="fixed inset-0 z-30" />
          <ul aria-label="Shopping location" className={locationMenuStyles}>
            {locations.map((location) => {
              const selected = location === selectedLocation;
              let optionStyles = locationOptionStyles;
              if (selected) {
                optionStyles = `${locationOptionStyles} ${chosenLocationStyles}`;
              }
              return (
                <li key={location}>
                  <button type="button" aria-pressed={selected} onClick={() => chooseLocation(location)} className={optionStyles}>
                    {location}
                  </button>
                </li>
              );
            })}
          </ul>
        </>
      )}
    </div>
  );
}
