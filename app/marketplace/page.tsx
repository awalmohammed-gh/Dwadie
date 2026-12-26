import type { Metadata } from "next";
import { Suspense } from "react";
import { MarketplaceView } from "@/components/marketplace/MarketplaceView";
import {
  marketplaceProducts,
  marketplaceSuggestionSource,
} from "@/lib/marketplace-listings";
import { marketplaceLocations } from "@/lib/locations";
import { cartShops } from "@/lib/storefront";
export const metadata: Metadata = {
  title: "Marketplace",
  description: "Shop products from Ghanaian businesses on Dwadie.",
};

export default function MarketplacePage() {
  const products = marketplaceProducts();
  const locations = [...new Set([
    ...marketplaceLocations,
    ...products.flatMap(({ town }) => town ? [town] : []),
  ])];

  return (
    <Suspense>
      <MarketplaceView
        products={products}
        shops={cartShops()}
        suggestionSource={marketplaceSuggestionSource()}
        locations={locations}
      />
    </Suspense>
  );
}
