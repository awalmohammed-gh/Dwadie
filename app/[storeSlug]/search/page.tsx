import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { StorePageTitle } from "@/components/store-website/StorePageTitle";
import { StoreSearchResults } from "@/components/store-website/StoreSearchResults";
import { sectionSpacing } from "@/components/store-website/storeWebsiteStyles";
import { layoutStyleFor } from "@/lib/store-business-types";
import { searchableStoreProducts } from "@/lib/store-catalog";
import { storeSearchHref, websiteFor } from "@/lib/store-website";
import { findStorefront, storefrontHref } from "@/lib/storefront";

// A store's search page, for example /amasfashion/search?q=kente (16.24,
// VS1). Submitting a search in the header opens it. The page is built ahead of
// time without results; the words are read from the address in the
// browser (StoreSearchResults), inside Suspense as Next.js needs.
//
// Search engines are asked not to list it: its results change with every
// search.
//
// Server Component: it hands the store's products, with the words to look
// in, to the results part.

export const metadata: Metadata = {
  title: "Search",
  robots: { index: false },
};

export default async function StoreSearchPage({ params }: PageProps<"/[storeSlug]/search">) {
  const { storeSlug } = await params;
  const store = findStorefront(storeSlug);

  if (store === undefined) {
    notFound();
  }

  const website = websiteFor(store);

  return (
    <>
      <StorePageTitle
        title="Search"
        breadcrumbItems={[{ label: "Home", href: storefrontHref(store) }]}
      />

      <StoreContainer className={sectionSpacing}>
        {/* Nothing extra while the address is read: it takes a moment. */}
        <Suspense fallback={null}>
          <StoreSearchResults
            storeName={store.name}
            storeSlug={store.slug}
            searchHref={storeSearchHref(store)}
            products={searchableStoreProducts(store)}
            layoutStyle={layoutStyleFor(website.businessType)}
            templateId={website.templateId}
          />
        </Suspense>
      </StoreContainer>
    </>
  );
}
