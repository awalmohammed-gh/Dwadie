import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BeautyConcernView } from "@/components/store-website/beauty/BeautyConcernView";
import { storeProductCards } from "@/lib/store-catalog";
import { websiteFor } from "@/lib/store-website";
import { findStorefront, sampleStorefronts } from "@/lib/storefront";
import type { StorefrontStore, StorePromotionalCollection } from "@/lib/types";

// The products for one concern, for example
// /abenasnaturals/concerns/dry-skin (17.35): the ones the vendor chose, in
// their order. Only the Beauty design links here, from "Shop by concern".
//
// Server Component: it reads the store's website and products. The view shows
// the vendor's edited groups (18.9).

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
  if (store === undefined) {
    return { title: "Page not found" };
  }

  const concern = concernsOf(store).find(({ id }) => id === concernId);
  if (concern === undefined) {
    // A group added in this browser, or a wrong address: kept out of search
    // engines either way.
    return { title: "Chosen products", robots: { index: false } };
  }

  return {
    title: concern.title,
    description: `${concern.title}: products chosen by ${store.name}. Order on WhatsApp in a few taps.`,
  };
}

export default async function StoreConcernPage({ params }: ConcernPageProps) {
  const { storeSlug, concernId } = await params;
  const store = findStorefront(storeSlug);
  if (store === undefined) {
    notFound();
  }

  return (
    <BeautyConcernView
      store={store}
      builtWebsite={websiteFor(store)}
      cards={storeProductCards(store)}
      concernId={concernId}
    />
  );
}
