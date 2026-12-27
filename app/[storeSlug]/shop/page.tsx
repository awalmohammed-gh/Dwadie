import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StoreShopView } from "@/components/store-website/StoreShopView";
import { findStorefront } from "@/lib/storefront";

// A store's shop, for example /amasfashion/shop (16.22, VS2): every
// product the store shows, with the category links, the count and the
// order (16.21). What it shows is in StoreShopView.
//
// Server Component: it finds the store.

export async function generateMetadata({
  params,
}: PageProps<"/[storeSlug]/shop">): Promise<Metadata> {
  const { storeSlug } = await params;
  const store = findStorefront(storeSlug);
  if (store === undefined) {
    return { title: "Store not found" };
  }

  return {
    title: "Shop",
    description: `Everything from ${store.name}. Order on WhatsApp in a few taps.`,
  };
}

export default async function StoreShopPage({ params }: PageProps<"/[storeSlug]/shop">) {
  const { storeSlug } = await params;
  const store = findStorefront(storeSlug);

  if (store === undefined) {
    notFound();
  }

  return <StoreShopView store={store} />;
}
