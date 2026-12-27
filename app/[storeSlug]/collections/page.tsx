import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StoreAllCategories } from "@/components/store-website/StoreAllCategories";
import { storeCategoryLinks } from "@/lib/store-catalog";
import { findStorefront } from "@/lib/storefront";

// Every category of a store, for example /bolgaweavers/collections (17.38).
// What it shows is in StoreAllCategories.
//
// Server Component: it finds the store.

export async function generateMetadata({
  params,
}: PageProps<"/[storeSlug]/collections">): Promise<Metadata> {
  const { storeSlug } = await params;
  const store = findStorefront(storeSlug);
  if (store === undefined) {
    return { title: "Store not found" };
  }

  return {
    title: "All categories",
    description: `Every category at ${store.name}, to find what you need quickly.`,
  };
}

export default async function StoreCategoriesPage({
  params,
}: PageProps<"/[storeSlug]/collections">) {
  const { storeSlug } = await params;
  const store = findStorefront(storeSlug);

  if (store === undefined) {
    notFound();
  }

  return <StoreAllCategories store={store} categories={storeCategoryLinks(store)} />;
}
