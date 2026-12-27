import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StoreShopView } from "@/components/store-website/StoreShopView";
import { storeCategoryLinks } from "@/lib/store-catalog";
import { severalKinds, storeKinds } from "@/lib/store-kinds";
import { findStorefront, sampleStorefronts } from "@/lib/storefront";
import type { StorefrontStore, StoreKind } from "@/lib/types";

// One kind of product in a store that sells several, for example
// /bolgaweavers/shop/home-living (17.38), so a vendor can share a link to just
// their homeware. A store with one kind has the page too, though nothing links
// to it: a shared link keeps working when the vendor stops selling the others.
//
// Server Component: it finds the store and the kind.

type KindPageProps = PageProps<"/[storeSlug]/shop/[kindSlug]">;

export function generateStaticParams() {
  return sampleStorefronts.flatMap((store) =>
    severalKinds(store, storeCategoryLinks(store)).map((kind) => ({
      storeSlug: store.slug,
      kindSlug: kind.slug,
    })),
  );
}

async function findKind(
  params: KindPageProps["params"],
): Promise<{ store: StorefrontStore; kind: StoreKind } | undefined> {
  const { storeSlug, kindSlug } = await params;
  const store = findStorefront(storeSlug);
  if (store === undefined) {
    return undefined;
  }
  const kind = storeKinds(store, storeCategoryLinks(store)).find(({ slug }) => slug === kindSlug);
  return kind === undefined ? undefined : { store, kind };
}

export async function generateMetadata({ params }: KindPageProps): Promise<Metadata> {
  const found = await findKind(params);
  if (found === undefined) {
    return { title: "Page not found" };
  }

  const { store, kind } = found;
  return {
    title: kind.name,
    description: `${kind.name} from ${store.name}. Order on WhatsApp in a few taps.`,
  };
}

export default async function StoreKindPage({ params }: KindPageProps) {
  const found = await findKind(params);
  if (found === undefined) {
    notFound();
  }

  return <StoreShopView store={found.store} kind={found.kind} />;
}
