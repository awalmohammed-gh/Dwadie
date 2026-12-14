import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StorefrontAssembly } from "@/components/storefront/StorefrontAssembly";
import {
  findStorefront,
  sampleStorefronts,
  storefrontCategories,
  storefrontProducts,
} from "@/lib/storefront";

// A store's public page, for example /amasfashion (10.28, SV2). A Server
// Component: it finds the store and hands its data to StorefrontAssembly,
// which runs in the browser and keeps the shopper's choices.
//
// Sample data for now (SV1): when stores come from the database, this file
// loads them and passes them in the same way.

// Builds a page for each sample store ahead of time. Cache Components needs
// at least one. Any other address is checked when it is asked for, and shows
// the not found page if no store has it.
export function generateStaticParams() {
  return sampleStorefronts.map((store) => ({ storeSlug: store.slug }));
}

// The browser tab reads "Ama's Fashion | Dwadie" (the root layout adds the
// brand name).
export async function generateMetadata({
  params,
}: PageProps<"/[storeSlug]">): Promise<Metadata> {
  const { storeSlug } = await params;
  const store = findStorefront(storeSlug);

  if (store === undefined) {
    return { title: "Store not found" };
  }

  return {
    title: store.name,
    description: store.description,
  };
}

export default async function StorePage({
  params,
}: PageProps<"/[storeSlug]">) {
  const { storeSlug } = await params;
  const store = findStorefront(storeSlug);

  if (store === undefined) {
    notFound();
  }

  return (
    <StorefrontAssembly
      store={store}
      products={storefrontProducts(store)}
      categories={storefrontCategories(store)}
    />
  );
}
