import type { Metadata } from "next";
import { MarketplaceView } from "@/components/marketplace/MarketplaceView";
import { sampleMarketplaceProducts } from "@/lib/sample-marketplace";
import { sampleProducts } from "@/lib/sample-store";
import { sampleSuggestionSource } from "@/lib/search-suggestions";

// The marketplace page, /marketplace (4.27). A Server Component: it only
// hands the sample data to MarketplaceView, which runs in the browser and
// keeps the shopper's choices (MA1).
//
// Sample data for now (MA9): when products come from the database, this file
// loads them and passes them in the same way.

// The browser tab reads "Marketplace | Dwadie" (the root layout adds the
// brand name).
export const metadata: Metadata = {
  title: "Marketplace",
  description: "Shop products from Ghanaian businesses on Dwadie.",
};

export default function MarketplacePage() {
  return (
    <MarketplaceView
      products={sampleMarketplaceProducts}
      suggestionSource={sampleSuggestionSource}
      bannerImageSrc={sampleProducts.ankaraDress.imageSrc}
    />
  );
}
