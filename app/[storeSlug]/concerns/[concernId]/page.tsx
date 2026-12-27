import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { StorePageTitle } from "@/components/store-website/StorePageTitle";
import { StoreProductListing } from "@/components/store-website/StoreProductListing";
import { sectionSpacing } from "@/components/store-website/storeWebsiteStyles";
import { layoutStyleFor } from "@/lib/store-business-types";
import { pickBySlug, storeProductCards } from "@/lib/store-catalog";
import { websiteFor } from "@/lib/store-website";
import { findStorefront, sampleStorefronts, storefrontHref } from "@/lib/storefront";
import type { StorefrontStore, StorePromotionalCollection } from "@/lib/types";

// The products for one concern, for example
// /abenasnaturals/concerns/dry-skin (17.35): the ones the vendor chose, in
// their order. Only the Beauty design links here, from "Shop by concern".
//
// Server Component: it reads the store's website and products.

type ConcernPageProps = PageProps<"/[storeSlug]/concerns/[concernId]">;

/** The concerns a store's website names. */
function concernsOf(store: StorefrontStore): StorePromotionalCollection[] {
  return websiteFor(store).promotionalCollections ?? [];
}

export function generateStaticParams() {
  return sampleStorefronts.flatMap((store) =>
    concernsOf(store).map(({ id }) => ({ storeSlug: store.slug, concernId: id })),
  );
}

export async function generateMetadata({ params }: ConcernPageProps): Promise<Metadata> {
  const { storeSlug, concernId } = await params;
  const store = findStorefront(storeSlug);
  const concern = store && concernsOf(store).find(({ id }) => id === concernId);
  if (store === undefined || concern === undefined) {
    return { title: "Page not found" };
  }

  return {
    title: concern.title,
    description: `${concern.title}: products chosen by ${store.name}. Order on WhatsApp in a few taps.`,
  };
}

export default async function StoreConcernPage({ params }: ConcernPageProps) {
  const { storeSlug, concernId } = await params;
  const store = findStorefront(storeSlug);
  const concern = store && concernsOf(store).find(({ id }) => id === concernId);
  if (store === undefined || concern === undefined) {
    notFound();
  }

  const website = websiteFor(store);

  return (
    <>
      <StorePageTitle
        title={concern.title}
        breadcrumbItems={[{ label: "Home", href: storefrontHref(store) }]}
        description={`Chosen by ${store.name}.`}
      />

      <StoreContainer className={sectionSpacing}>
        <StoreProductListing
          cards={pickBySlug(storeProductCards(store), concern.productSlugs)}
          storeSlug={store.slug}
          layoutStyle={layoutStyleFor(website.businessType)}
          templateId={website.templateId}
          label={concern.title}
        />
      </StoreContainer>
    </>
  );
}
