import { notFound } from "next/navigation";
import { StoreHomeView } from "@/components/store-website/StoreHomeView";
import { storeCategoryLinks, storeProductCards } from "@/lib/store-catalog";
import { websiteFor } from "@/lib/store-website";
import { findStorefront, sampleStorefronts } from "@/lib/storefront";

// A store's homepage, for example /amasfashion (16.20, VS2): the store's
// marketing page, inside the website's frame (the layout). The product
// list that used to be here is now the shop (/amasfashion/shop, 16.22).
// The sections are in StoreHomeView.
//
// The browser tab shows only the store's name (the layout's title).
//
// Server Component: it reads the store's content and data.

export function generateStaticParams() {
  return sampleStorefronts.map((store) => ({ storeSlug: store.slug }));
}

export default async function StoreHomePage({ params }: PageProps<"/[storeSlug]">) {
  const { storeSlug } = await params;
  const store = findStorefront(storeSlug);

  if (store === undefined) {
    notFound();
  }

  return (
    <StoreHomeView
      store={store}
      builtWebsite={websiteFor(store)}
      categories={storeCategoryLinks(store)}
      cards={storeProductCards(store)}
    />
  );
}
