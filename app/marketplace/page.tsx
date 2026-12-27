import type { Metadata } from "next";
import { Suspense } from "react";
import { MarketplaceLoading } from "@/components/marketplace/MarketplaceLoading";
import { MarketplaceView } from "@/components/marketplace/MarketplaceView";
import { marketplaceViewport } from "@/lib/app-colours";
import {
  featuredCollection,
  marketplaceProducts,
  marketplaceSuggestionSource,
} from "@/lib/marketplace-listings";
import { marketplaceLocations } from "@/lib/locations";
import { cartShops } from "@/lib/storefront";

export const viewport = marketplaceViewport;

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
    <Suspense
      fallback={
        <MarketplaceLoading shops={cartShops()} message="Loading products" activeItem="categories" />
      }
    >
      <MarketplaceView
        products={products}
        featured={featuredCollection()}
        shops={cartShops()}
        suggestionSource={marketplaceSuggestionSource()}
        locations={locations}
      />
    </Suspense>
  );
}
