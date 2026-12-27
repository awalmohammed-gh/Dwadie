import type { Metadata } from "next";
import {
  featuredBusinessCards,
  homeCategoryBoxes,
  lowPriceHomeProducts,
  madeInGhanaFeature,
  moreBusinessCards,
  marketplaceHomeProducts,
  newArrivalHomeProducts,
  trendingHomeProducts,
} from "@/lib/marketplace-listings";
import { cartShops } from "@/lib/storefront";
import { MarketplaceClient } from "./_components/MarketplaceClient";

export const metadata: Metadata = {
  title: "Dwadie: Discover Ghanaian Shops & Products",
  description:
    "Shop fashion, food, crafts, beauty, electronics, and groceries from trusted local Ghanaian businesses on Dwadie and order directly on WhatsApp.",
};

// The marketplace homepage. Its businesses and products are built here, on
// the server, from the stores' own data (Phase 16, 16.37), so only the
// cards it shows reach the browser.
export default function HomePage() {
  return (
    <MarketplaceClient
      featuredBusinesses={featuredBusinessCards()}
      moreBusinesses={moreBusinessCards()}
      categoryBoxes={homeCategoryBoxes()}
      madeInGhana={madeInGhanaFeature()}
      lowPriceProducts={lowPriceHomeProducts()}
      trendingProducts={trendingHomeProducts()}
      newArrivals={newArrivalHomeProducts()}
      products={marketplaceHomeProducts()}
      shops={cartShops()}
    />
  );
}
