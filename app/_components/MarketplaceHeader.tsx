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
  const [locationMenuOpen, setLocationMenuOpen] = useState(false);
  const locationButtonRef = useRef<HTMLButtonElement>(null);

  // Escape closes the location menu and puts focus back on its button.
  function handleLocationKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape" && locationMenuOpen) {
      setLocationMenuOpen(false);
      locationButtonRef.current?.focus();
    }
  }

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-surface/95 backdrop-blur-md">
      <PageContainer className="py-3">
        <div className="flex items-center justify-between gap-3 lg:gap-6">
          {/* Left: Logo + Location Picker */}
          <div className="flex shrink-0 items-center gap-3 sm:gap-5">
            <Logo size="sm" />

            <div
              className="relative hidden sm:block"
              onKeyDown={handleLocationKeyDown}
            >
              <button
                ref={locationButtonRef}
                type="button"
                aria-expanded={locationMenuOpen}
                onClick={() => setLocationMenuOpen((prev) => !prev)}
                className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-left transition-colors hover:bg-muted"
              >
                <MapPin
                  aria-hidden="true"
                  className="size-4 shrink-0 text-muted-foreground"
                />
                <div>
                  <span className="block text-[10.5px] leading-none text-muted-foreground">
                    Shopping in
                  </span>
                  <span className="mt-0.5 flex items-center gap-1 text-xs font-bold leading-none text-foreground">
                    {selectedLocation}
                    <ChevronDown
                      aria-hidden="true"
                      className="size-3.5 text-muted-foreground"
                    />
                  </span>
                </div>
              </button>

              {locationMenuOpen && (
                <>
                  <div
                    aria-hidden="true"
                    onClick={() => setLocationMenuOpen(false)}
                    className="fixed inset-0 z-30"
                  />
                  <ul
                    aria-label="Shopping location"
                    className="absolute top-full left-0 z-40 mt-1.5 w-44 rounded-xl border border-border bg-surface p-1.5 shadow-lg"
                  >
                    {ghanaLocations.map((loc) => {
                      const active = loc === selectedLocation;
                      return (
                        <li key={loc}>
                          <button
                            type="button"
                            aria-pressed={active}
                            onClick={() => {
                              onLocationChange(loc);
                              setLocationMenuOpen(false);
                            }}
                            className={
                              active
                                ? "flex w-full items-center rounded-lg bg-primary-soft px-3 py-2 text-left text-xs font-semibold text-primary"
                                : "flex w-full items-center rounded-lg px-3 py-2 text-left text-xs font-medium text-foreground transition-colors hover:bg-muted"
                            }
                          >
                            {loc}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </>
              )}
            </div>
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
      </PageContainer>
    </header>
  );
}
