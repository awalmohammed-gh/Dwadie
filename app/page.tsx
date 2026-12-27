import type { Metadata } from "next";
import { marketplaceViewport } from "@/lib/app-colours";
import {
  bestSellingHomeProducts,
  featuredBusinessCards,
  homeCategoryBoxes,
  lowPriceHomeProducts,
  moreBusinessCards,
  marketplaceHomeProducts,
  newArrivalHomeProducts,
  trendingHomeProducts,
} from "@/lib/marketplace-listings";
import { cartShops } from "@/lib/storefront";
import { MarketplaceClient } from "./_components/MarketplaceClient";

export const viewport = marketplaceViewport;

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
      stores={[...featuredBusinessCards(), ...moreBusinessCards()]}
      categoryBoxes={homeCategoryBoxes()}
      bestSellers={bestSellingHomeProducts()}
      trendingProducts={trendingHomeProducts()}
      lowPriceProducts={lowPriceHomeProducts()}
      newArrivals={newArrivalHomeProducts()}
      products={marketplaceHomeProducts()}
      shops={cartShops()}
    />
  );
}
