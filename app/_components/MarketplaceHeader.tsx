"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import {
  ChevronDown,
  MapPin,
  Search,
  ShoppingBag,
  User,
  X,
} from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { PageContainer } from "@/components/layout/PageContainer";
import { ghanaLocations, startSellingPageHref } from "@/lib/marketplace";

type MarketplaceHeaderProps = {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedLocation: string;
  onLocationChange: (location: string) => void;
  bagCount: number;
  onOpenBag: () => void;
};

export function MarketplaceHeader({
  searchQuery,
  onSearchChange,
  selectedLocation,
  onLocationChange,
  bagCount,
  onOpenBag,
}: MarketplaceHeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-surface/95 backdrop-blur-md">
      <PageContainer className="py-3">
        <div className="flex items-center justify-between gap-3 lg:gap-6">
          {/* Left: Logo + Location Picker */}
          <div className="flex shrink-0 items-center gap-3 sm:gap-5">
            <Logo size="sm" />

            {/* From 640px: the two-line picker beside the logo */}
            <LocationPicker
              layout="stacked"
              selectedLocation={selectedLocation}
              onLocationChange={onLocationChange}
              className="hidden sm:block"
            />
          </div>

          {/* Center: Desktop Search Input */}
          <div className="hidden max-w-xl flex-1 md:block">
            <label className="relative flex items-center">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 size-4 text-muted-foreground"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search products or businesses"
                aria-label="Search products or businesses"
                className="h-10.5 w-full rounded-full border border-transparent bg-[#eef1ee] pr-9 pl-10 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary/40 focus:bg-surface focus:outline-none [&::-webkit-search-cancel-button]:appearance-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => onSearchChange("")}
                  className="absolute right-3 inline-flex size-5 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  <X className="size-3.5" />
                </button>
              )}
            </label>
          </div>

          {/* Right: Start selling link + Shopping Bag + Profile */}
          <div className="flex shrink-0 items-center gap-3 sm:gap-4">
            <Link
              href={startSellingPageHref}
              className="rounded-sm text-xs font-semibold text-primary underline decoration-primary/70 underline-offset-4 transition-colors hover:text-primary-hover sm:text-sm"
            >
              Start selling
            </Link>

            <button
              type="button"
              onClick={onOpenBag}
              aria-label={
                bagCount > 0
                  ? `Open shopping bag (${bagCount} items)`
                  : "Open shopping bag"
              }
              className="relative inline-flex size-9.5 items-center justify-center rounded-full text-foreground transition-colors hover:bg-muted"
            >
              <ShoppingBag aria-hidden="true" className="size-5 stroke-[1.8]" />
              {bagCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex size-4.5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-surface">
                  {bagCount}
                </span>
              )}
            </button>

            <Link
              href="/sign-in"
              aria-label="Sign in to your account"
              className="inline-flex size-9 items-center justify-center rounded-full bg-[#eef1ee] text-muted-foreground transition-colors hover:bg-primary-soft hover:text-primary"
            >
              <User aria-hidden="true" className="size-4.5" />
            </Link>
          </div>
        </div>

        {/* Mobile Search Input */}
        <div className="mt-2.5 md:hidden">
          <label className="relative flex items-center">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 size-4 text-muted-foreground"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search products or businesses"
              aria-label="Search products or businesses"
              className="h-10 w-full rounded-full border border-transparent bg-[#eef1ee] pr-9 pl-10 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary/40 focus:bg-surface focus:outline-none [&::-webkit-search-cancel-button]:appearance-none"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => onSearchChange("")}
                className="absolute right-3 inline-flex size-5 items-center justify-center rounded-full text-muted-foreground hover:text-foreground"
              >
                <X className="size-3.5" />
              </button>
            )}
          </label>
        </div>

        {/* Phones (below 640px): the top row has no room, so the picker
            gets its own slim line under the search box */}
        <LocationPicker
          layout="inline"
          selectedLocation={selectedLocation}
          onLocationChange={onLocationChange}
          className="mt-1.5 sm:hidden"
        />
      </PageContainer>
    </header>
  );
}

// ── Location picker ──────────────────────────────────────────

type LocationPickerProps = {
  /** "stacked": "Shopping in" above the place, for the top row.
      "inline": "Shopping in All of Ghana" on one line, for phones. */
  layout: "stacked" | "inline";
  selectedLocation: string;
  onLocationChange: (location: string) => void;
  /** Where it shows, e.g. "hidden sm:block". */
  className?: string;
};

// The button that opens the menu: a soft grey background on hover.
const pickerButtonStyles =
  "flex items-center gap-2 rounded-lg px-2 py-1.5 text-left transition-colors hover:bg-muted";

// On phones: pulled 8px left so the pin lines up with the search box's edge.
const inlineButtonStyles = "-ml-2";

// "Shopping in", small and grey.
const stackedCaptionStyles =
  "block text-[10.5px] leading-none text-muted-foreground";
const inlineCaptionStyles = "text-xs text-muted-foreground";

// The chosen place, bold, with the small arrow after it.
const stackedPlaceStyles =
  "mt-0.5 flex items-center gap-1 text-xs font-bold leading-none text-foreground";
const inlinePlaceStyles =
  "inline-flex items-center gap-1 text-xs font-bold text-foreground";

// The menu: a 176px white card under the button. The see-through layer
// behind it covers the page, so a tap anywhere else closes the menu.
const menuBackdropStyles = "fixed inset-0 z-30";
const menuStyles =
  "absolute top-full left-0 z-40 mt-1.5 w-44 rounded-xl border border-border " +
  "bg-surface p-1.5 shadow-lg";

// Each place in the menu: the chosen one green, the others grey on hover.
const optionShape =
  "flex w-full items-center rounded-lg px-3 py-2 text-left text-xs";
const chosenOptionColours = "bg-primary-soft font-semibold text-primary";
const otherOptionColours =
  "font-medium text-foreground transition-colors hover:bg-muted";

// "Shopping in All of Ghana" with a pin and a menu of places. Each copy
// keeps its own open or closed state.
function LocationPicker({
  layout,
  selectedLocation,
  onLocationChange,
  className,
}: LocationPickerProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Escape closes the menu and puts focus back on its button.
  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape" && menuOpen) {
      setMenuOpen(false);
      buttonRef.current?.focus();
    }
  }

  function chooseLocation(location: string) {
    onLocationChange(location);
    setMenuOpen(false);
  }

  const arrow = (
    <ChevronDown aria-hidden="true" className="size-3.5 text-muted-foreground" />
  );

  // The words on the button: two lines in the top row, one line on phones.
  let label = (
    <div>
      <span className={stackedCaptionStyles}>Shopping in</span>
      <span className={stackedPlaceStyles}>
        {selectedLocation}
        {arrow}
      </span>
    </div>
  );
  let buttonStyles = pickerButtonStyles;
  if (layout === "inline") {
    label = (
      <span>
        <span className={inlineCaptionStyles}>Shopping in </span>
        <span className={inlinePlaceStyles}>
          {selectedLocation}
          {arrow}
        </span>
      </span>
    );
    buttonStyles = `${pickerButtonStyles} ${inlineButtonStyles}`;
  }

  return (
    <div className={`relative ${className ?? ""}`} onKeyDown={handleKeyDown}>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((wasOpen) => !wasOpen)}
        className={buttonStyles}
      >
        <MapPin aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
        {label}
      </button>

      {menuOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setMenuOpen(false)}
            className={menuBackdropStyles}
          />
          <ul aria-label="Shopping location" className={menuStyles}>
            {ghanaLocations.map((location) => {
              const chosen = location === selectedLocation;
              let optionColours = otherOptionColours;
              if (chosen) {
                optionColours = chosenOptionColours;
              }
              return (
                <li key={location}>
                  <button
                    type="button"
                    aria-pressed={chosen}
                    onClick={() => chooseLocation(location)}
                    className={`${optionShape} ${optionColours}`}
                  >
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
