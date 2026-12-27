import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FragranceOrder } from "@/components/store-website/fragrance/FragranceOrder";
import { findStorefront, sampleStorefronts } from "@/lib/storefront";

// The order a shopper has just sent from a store's checkout, for example
// /scentatelier/order. Only the Fragrance design opens it.
//
// Server Component: it finds the store. The order itself is only in the
// shopper's browser (lib/order-request-store.ts).

export const metadata: Metadata = {
  title: "Your order",
  robots: { index: false },
};

export function generateStaticParams() {
  return sampleStorefronts.map((store) => ({ storeSlug: store.slug }));
}

export default async function StoreOrderPage({ params }: PageProps<"/[storeSlug]/order">) {
  const { storeSlug } = await params;
  const store = findStorefront(storeSlug);

  if (store === undefined) {
    notFound();
  }

  return <FragranceOrder store={store} />;
}
