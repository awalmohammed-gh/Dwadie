import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StoreCategoryLinks } from "@/components/store-website/StoreCategoryLinks";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { StorePageTitle } from "@/components/store-website/StorePageTitle";
import { StoreProductListing } from "@/components/store-website/StoreProductListing";
import { sectionSpacing } from "@/components/store-website/storeWebsiteStyles";
import { layoutStyleFor } from "@/lib/store-business-types";
import { storeCategoryLinks, storeProductCards } from "@/lib/store-catalog";
import { storeShopHref, websiteFor } from "@/lib/store-website";
import { findStorefront, storefrontHref } from "@/lib/storefront";

// A store's shop, for example /amasfashion/shop (16.22, VS2): every
// product the store shows, with the category links, the count and the
// order (16.21). This is the product list the store page used to have.
//
// Server Component: it reads the store's products; the order is kept in
// the browser by StoreProductListing.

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

  const website = websiteFor(store);
  const shopHref = storeShopHref(store);

  return (
    <>
      <StorePageTitle
        title="Shop"
        breadcrumbItems={[{ label: "Home", href: storefrontHref(store) }]}
        description={`Everything from ${store.name}. Order on WhatsApp in a few taps.`}
      />

      <StoreContainer className={sectionSpacing}>
        <StoreCategoryLinks
          categories={storeCategoryLinks(store)}
          shopHref={shopHref}
          className="mb-6"
        />
        <StoreProductListing
          cards={storeProductCards(store)}
          storeSlug={store.slug}
          layoutStyle={layoutStyleFor(website.businessType)}
          templateId={website.templateId}
          label={`${store.name} products`}
        />
      </StoreContainer>
    </>
  );
}
