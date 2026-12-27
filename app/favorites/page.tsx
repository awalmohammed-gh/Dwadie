import type { Metadata } from "next";
import { marketplaceViewport } from "@/lib/app-colours";
import { marketplaceHomeProducts } from "@/lib/marketplace-listings";
import { cartShops } from "@/lib/storefront";
import { FavoritesView } from "./_components/FavoritesView";

// The shopper's favorites, /favorites (17.23): every product saved with a
// heart, from any store. Each store's own wishlist page shows only its own.
//
// Server Component: FavoritesView runs in the browser, where the saved
// products are.

export const viewport = marketplaceViewport;

export const metadata: Metadata = {
  title: "Your favorites",
  robots: { index: false },
};

export default function FavoritesPage() {
  return <FavoritesView products={marketplaceHomeProducts()} shops={cartShops()} />;
}
