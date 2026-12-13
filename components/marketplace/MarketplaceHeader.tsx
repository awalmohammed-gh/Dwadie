import type { ComponentProps } from "react";
import { Logo } from "@/components/layout/Logo";
import { PageContainer } from "@/components/layout/PageContainer";
import { CartIcon } from "@/components/marketplace/CartIcon";
import { CustomerAccountButton } from "@/components/marketplace/CustomerAccountButton";
import { LocationSelector } from "@/components/marketplace/LocationSelector";
import { MarketplaceSearch } from "@/components/marketplace/MarketplaceSearch";
import type { SuggestionSource } from "@/lib/types";

// The marketplace's header (4.6). It only arranges approved parts:
// the Logo, LocationSelector (4.1), MarketplaceSearch with suggestions
// (4.2, 4.3), CartIcon (4.4) and CustomerAccountButton (4.5).
//
// Server Component (MH5): it has no state of its own. The location, search
// and account parts are Client Components and run in the browser by themselves.
// All props are plain data. No actions are connected yet: nothing filters or
// opens a page (MH5).
//
// Not sticky for now (MH4): that is decided with real page content in 4.27.

type MarketplaceHeaderProps = {
  /** Items in the cart, for the count on the bag. Defaults to 0. */
  cartCount?: number;
  /** The signed-in shopper. Leave out when nobody is signed in. */
  customer?: ComponentProps<typeof CustomerAccountButton>["customer"];
  /** The products and businesses to suggest as you type. Leave out for none. */
  suggestionSource?: SuggestionSource;
  /** The location chosen at first. Defaults to "All of Ghana". */
  defaultLocation?: string;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// White with a 1px light grey line along the bottom (MH1).
const headerStyles = "border-b border-border bg-surface";

// Inside PageContainer (the usual page width and side padding).
// The code order is the reading order at every width: logo, location,
// search, cart and account. Only the arrangement changes (MH3).
//
// Phones, below 768px (MH2): two rows, each its own flex row.
// From 768px (MH2): md:contents removes the two row boxes, so their parts
// sit directly in one flex row, 76px tall, 16px apart.
const containerStyles = "md:flex md:h-19 md:items-center md:gap-4";

// Row 1 on phones: 64px like the homepage's mobile bar, logo on the left,
// location on the right.
const topRowStyles = "flex h-16 items-center justify-between gap-2 md:contents";

// Row 2 on phones: the search with the cart and account beside it, 8px
// apart, 12px above the bottom line.
const bottomRowStyles = "flex items-center gap-2 pb-3 md:contents";

// Logo and location keep their own width; only the search shrinks.
const logoStyles = "shrink-0";
const locationStyles = "shrink-0";

// Search: fills the space left. min-w-0 lets it shrink on narrow screens.
// From 768px it stops growing at 672px (max-w-2xl).
const searchStyles = "min-w-0 flex-1 md:max-w-2xl";

// Cart and account together, 4px apart, so they read as a pair. Pushed to
// the right edge from 768px.
const actionsStyles = "flex shrink-0 items-center gap-1 md:ml-auto";

export function MarketplaceHeader({
  cartCount = 0,
  customer,
  suggestionSource,
  defaultLocation,
  className,
}: MarketplaceHeaderProps) {
  return (
    <header className={[headerStyles, className].filter(Boolean).join(" ")}>
      <PageContainer className={containerStyles}>
        <div className={topRowStyles}>
          <Logo className={logoStyles} />
          <LocationSelector defaultLocation={defaultLocation} className={locationStyles} />
        </div>
        <div className={bottomRowStyles}>
          <MarketplaceSearch suggestionSource={suggestionSource} className={searchStyles} />
          <div className={actionsStyles}>
            <CartIcon count={cartCount} />
            <CustomerAccountButton customer={customer} />
          </div>
        </div>
      </PageContainer>
    </header>
  );
}
