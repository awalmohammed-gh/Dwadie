import type { Metadata } from "next";
import { MarketplaceView } from "@/components/marketplace/MarketplaceView";
import {
  marketplaceProducts,
  marketplaceSuggestionSource,
} from "@/lib/marketplace-listings";
import { sampleProducts } from "@/lib/sample-store";
import { cartShops } from "@/lib/storefront";

// The marketplace page, /marketplace (4.27). A Server Component: it only
// hands the products to MarketplaceView, which runs in the browser and
// keeps the shopper's choices (MA1).
//
// Phase 16 (16.37): the products are every store's published products,
// read from the stores' own data (lib/marketplace-listings.ts), and each
// card opens the product's marketplace page (16.39). When products come
// from the database, this file loads them and passes them in the same way.

// The browser tab reads "Marketplace | Dwadie" (the root layout adds the
// brand name).
export const metadata: Metadata = {
  title: "Marketplace",
  description: "Shop products from Ghanaian businesses on Dwadie.",
};

export default function MarketplacePage() {
  return (
    <MarketplaceView
      products={marketplaceProducts()}
      shops={cartShops()}
      suggestionSource={marketplaceSuggestionSource()}
      bannerImageSrc={sampleProducts.ankaraDress.imageSrc}
    />
  );
}
