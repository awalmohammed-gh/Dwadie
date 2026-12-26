import type { ComponentProps } from "react";
import { Logo } from "@/components/layout/Logo";
import { NavbarSearch } from "@/components/layout/NavbarSearch";
import { PageContainer } from "@/components/layout/PageContainer";
import { CartIcon } from "@/components/marketplace/CartIcon";
import { CustomerAccountButton } from "@/components/marketplace/CustomerAccountButton";
import { LocationSelector } from "@/components/marketplace/LocationSelector";
import { marketplacePageHref } from "@/lib/marketplace";
import type { SuggestionSource } from "@/lib/types";

// The marketplace's header (4.6). It only arranges approved parts:
// the Logo, LocationSelector (4.1), MarketplaceSearch with suggestions
// (4.2, 4.3), CartIcon (4.4) and CustomerAccountButton (4.5).
//
// Server Component (MH5): it has no state of its own. The location, search
// and account parts are Client Components and run in the browser by themselves.
// Search navigates to the marketplace with a query in the URL.

type MarketplaceHeaderProps = {
  /** Items in the cart, for the count on the bag. Defaults to 0. */
  cartCount?: number;
  /** The signed-in shopper. Leave out when nobody is signed in. */
  customer?: ComponentProps<typeof CustomerAccountButton>["customer"];
  /** The products and businesses to suggest as you type. Leave out for none. */
  suggestionSource?: SuggestionSource;
  /** The location chosen at first. Defaults to "All of Ghana". */
  defaultLocation?: string;
  /** The active search on the results page. */
  query?: string;
  /** Passed to LocationSelector: runs when a location is chosen (MA4). */
  onLocationChange?: (location: string) => void;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

const headerStyles = "relative z-40 border-b border-border bg-surface";
const containerStyles = "flex min-h-16 flex-wrap items-center gap-x-3 gap-y-1 py-2 sm:min-h-19 sm:flex-nowrap sm:gap-4";

export function MarketplaceHeader({
  cartCount = 0,
  customer,
  suggestionSource,
  defaultLocation,
  query,
  onLocationChange,
  className,
}: MarketplaceHeaderProps) {
  return (
    <header className={[headerStyles, className].filter(Boolean).join(" ")}>
      <PageContainer className={containerStyles}>
        <Logo className="shrink-0" />
        <LocationSelector
          defaultLocation={defaultLocation}
          onLocationChange={onLocationChange}
          className="order-last w-full sm:order-0 sm:w-auto"
        />
        <div className="ml-auto flex shrink-0 items-center gap-1">
          <NavbarSearch
            searchHref={marketplacePageHref}
            label="Search marketplace"
            placeholder="Search products or businesses"
            defaultQuery={query}
            suggestionSource={suggestionSource}
          />
          <CartIcon count={cartCount} />
          <CustomerAccountButton customer={customer} />
        </div>
      </PageContainer>
    </header>
  );
}
