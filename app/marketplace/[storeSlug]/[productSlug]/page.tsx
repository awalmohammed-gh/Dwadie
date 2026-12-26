import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PageContainer } from "@/components/layout/PageContainer";
import { MarketplaceProductDetails } from "@/components/marketplace/MarketplaceProductDetails";
import { productOpenGraph, productPreviewText } from "@/lib/link-preview";
import { toMarketplaceCard } from "@/lib/marketplace-card";
import { marketplaceCategoryOf, marketplaceProducts, marketplaceSuggestionSource, toMarketplaceProduct } from "@/lib/marketplace-listings";
import { storePolicyHref, websiteFor } from "@/lib/store-website";
import {
  cartShops,
  findStorefront,
  findStorefrontProduct,
  sampleStorefronts,
  storefrontProductHref,
  storefrontProducts,
} from "@/lib/storefront";

// A product's page on the Dwadie marketplace, for example
// /marketplace/amasfashion/ankara-dress (16.39, decision VS10).
//
// Builds a page for every published product of every sample store ahead
// of time.
export function generateStaticParams() {
  return sampleStorefronts.flatMap((store) =>
    storefrontProducts(store).map((product) => ({
      storeSlug: store.slug,
      productSlug: product.slug,
    })),
  );
}

// The browser tab reads "Ankara Dress from Ama's Fashion | Dwadie": the
// root layout adds "Dwadie".
export async function generateMetadata({
  params,
}: PageProps<"/marketplace/[storeSlug]/[productSlug]">): Promise<Metadata> {
  const { storeSlug, productSlug } = await params;
  const store = findStorefront(storeSlug);
  if (store === undefined) {
    return { title: "Product not found" };
  }

  const product = findStorefrontProduct(store, productSlug);
  if (product === undefined) {
    return { title: "Product not found" };
  }

  return {
    title: `${product.name} from ${store.name}`,
    description: productPreviewText(product),
    openGraph: productOpenGraph(store, product, "Dwadie"),
    // The store's own page shows the same product. Search engines list that
    // one, so the two don't compete.
    alternates: { canonical: storefrontProductHref(store, product.slug) },
  };
}

export default function MarketplaceProductPage({
  params,
}: PageProps<"/marketplace/[storeSlug]/[productSlug]">) {
  return (
    <Suspense fallback={
      <PageContainer className="pt-6">
        <p role="status" className="sr-only">Loading product details</p>
        <div aria-hidden="true" className="grid gap-4 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)] lg:gap-7">
          <div className="aspect-square rounded-2xl bg-muted" />
          <div className="h-64 rounded-2xl bg-muted" />
        </div>
      </PageContainer>
    }>
      <MarketplaceProductContent params={params} />
    </Suspense>
  );
}

async function MarketplaceProductContent({
  params,
}: Pick<PageProps<"/marketplace/[storeSlug]/[productSlug]">, "params">) {
  const { storeSlug, productSlug } = await params;

  const store = findStorefront(storeSlug);
  if (store === undefined) {
    notFound();
  }

  const product = findStorefrontProduct(store, productSlug);
  if (product === undefined) {
    notFound();
  }

  const category = marketplaceCategoryOf(store, product);
  const card = toMarketplaceCard(toMarketplaceProduct(store, product));
  const catalog = marketplaceProducts();
  const moreFromStore = catalog.filter((item) => item.vendorSlug === store.slug && item.productSlug !== product.slug);
  const related = category ? catalog.filter((item) => item.vendorSlug !== store.slug && item.category === category) : [];
  const policies = websiteFor(store).policies
    .filter(({ key }) => key === "delivery" || key === "returns")
    .map(({ key, title, summary }) => ({ key, title, summary, href: storePolicyHref(store, key) }));
  return (
    <MarketplaceProductDetails
      key={card.id}
      card={card}
      product={product}
      store={store}
      shops={cartShops()}
      category={category}
      related={related.slice(0, 4).map(toMarketplaceCard)}
      moreFromStore={moreFromStore.slice(0, 4).map(toMarketplaceCard)}
      storeProductCount={moreFromStore.length + 1}
      policies={policies}
      suggestionSource={marketplaceSuggestionSource()}
    />
  );
}
