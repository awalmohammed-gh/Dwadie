import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StoreShopView } from "@/components/store-website/StoreShopView";
import { storeCategoryLinks } from "@/lib/store-catalog";
import {
  findStorefront,
  sampleStorefronts,
  storefrontCategoryDetails,
} from "@/lib/storefront";
import type { StoreCategoryLink, StorefrontStore } from "@/lib/types";

// One category of a store, for example /amasfashion/collections/dresses
// (16.23, VS1): the category's name and description, the category links
// with this one marked, and its products with the count and order.
// The address matches the dashboard's category links
// (buildCategoryPublicUrl). A hidden or empty category has no page. What it
// shows is in StoreShopView.
//
// Server Component: it finds the store and the category.

// Builds a page for every listed category of every sample store ahead
// of time.
export function generateStaticParams() {
  return sampleStorefronts.flatMap((store) =>
    storefrontCategoryDetails(store).map((category) => ({
      storeSlug: store.slug,
      categorySlug: category.slug,
    })),
  );
}

function findCategory(store: StorefrontStore, categorySlug: string): StoreCategoryLink | undefined {
  return storeCategoryLinks(store).find(({ slug }) => slug === categorySlug);
}

// The browser tab reads "Dresses | Ama's Fashion".
export async function generateMetadata({
  params,
}: PageProps<"/[storeSlug]/collections/[categorySlug]">): Promise<Metadata> {
  const { storeSlug, categorySlug } = await params;
  const store = findStorefront(storeSlug);
  if (store === undefined) {
    return { title: "Category not found" };
  }

  const category = findCategory(store, categorySlug);
  if (category === undefined) {
    return { title: "Category not found" };
  }

  // A vendor may leave a category's description empty.
  const description = category.description?.trim() || `${category.name} from ${store.name}.`;
  return { title: category.name, description };
}

export default async function StoreCategoryPage({
  params,
}: PageProps<"/[storeSlug]/collections/[categorySlug]">) {
  const { storeSlug, categorySlug } = await params;

  const store = findStorefront(storeSlug);
  if (store === undefined) {
    notFound();
  }

  const category = findCategory(store, categorySlug);
  if (category === undefined) {
    notFound();
  }

  return <StoreShopView store={store} category={category} />;
}
