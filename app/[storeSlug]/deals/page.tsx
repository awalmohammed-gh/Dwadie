import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { StorePageTitle } from "@/components/store-website/StorePageTitle";
import { StoreProductListing } from "@/components/store-website/StoreProductListing";
import { sectionSpacing } from "@/components/store-website/storeWebsiteStyles";
import { layoutStyleFor } from "@/lib/store-business-types";
import { storeProductCards } from "@/lib/store-catalog";
import { storeDeals } from "@/lib/store-home";
import { websiteFor } from "@/lib/store-website";
import { findStorefront, storefrontHref } from "@/lib/storefront";
import type { StorefrontStore } from "@/lib/types";

// A store's deals, for example /kojosgadgets/deals (17.34): its discounted
// products in stock, the largest discount first. Every design but Fresh links to
// it, and only when the store has some. Beauty, Fragrance and Artisan call them
// offers (17.35, 17.59).
//
// Server Component: it reads the store's products.

function pageName(store: StorefrontStore): string {
  const saysOffers = ["beauty", "fragrance", "artisan"].includes(websiteFor(store).templateId);
  return saysOffers ? "Offers" : "Deals";
}

export async function generateMetadata({
  params,
}: PageProps<"/[storeSlug]/deals">): Promise<Metadata> {
  const { storeSlug } = await params;
  const store = findStorefront(storeSlug);
  if (store === undefined) {
    return { title: "Store not found" };
  }

  return {
    title: pageName(store),
    description: `Lower prices from ${store.name}. Order on WhatsApp in a few taps.`,
  };
}

export default async function StoreDealsPage({ params }: PageProps<"/[storeSlug]/deals">) {
  const { storeSlug } = await params;
  const store = findStorefront(storeSlug);

  if (store === undefined) {
    notFound();
  }

  const website = websiteFor(store);

  return (
    <>
      <StorePageTitle
        title={pageName(store)}
        breadcrumbItems={[{ label: "Home", href: storefrontHref(store) }]}
        description={`Lower prices from ${store.name}, the largest discounts first.`}
      />

      <StoreContainer className={sectionSpacing}>
        <StoreProductListing
          cards={storeDeals(storeProductCards(store))}
          storeSlug={store.slug}
          layoutStyle={layoutStyleFor(website.businessType)}
          templateId={website.templateId}
          label={`${store.name} deals`}
          emptyTitle="No deals right now"
        />
      </StoreContainer>
    </>
  );
}
