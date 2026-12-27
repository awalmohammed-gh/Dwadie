import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";
import { PageContainer } from "@/components/layout/PageContainer";
import { MarketplaceProductDetails } from "@/components/marketplace/MarketplaceProductDetails";
import { isOutOfStock } from "@/components/marketplace/ProductAvailability";
import { shelfColumns } from "@/components/marketplace/MarketplaceProductShelf";
import { productOpenGraph, productPreviewText } from "@/lib/link-preview";
import { toMarketplaceCard } from "@/lib/marketplace-card";
import {
  marketplaceCategoryOf,
  marketplaceProductHref,
  marketplaceProducts,
  marketplaceSuggestionSource,
  toMarketplaceProduct,
} from "@/lib/marketplace-listings";
import { storePolicyHref, websiteFor } from "@/lib/store-website";
import {
  cartShops,
  findMarketplaceProduct,
  findStorefront,
  findStorefrontProduct,
  sampleStorefronts,
  storefrontProductHref,
  storeMarketplaceProducts,
} from "@/lib/storefront";

// A product's page on the Dwadie marketplace, for example
// /marketplace/amasfashion/ankara-dress (16.39, decision VS10).
//
// Builds a page for every marketplace product of every sample store ahead
// of time.
export function generateStaticParams() {
  return sampleStorefronts.flatMap((store) =>
    storeMarketplaceProducts(store).map((product) => ({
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

  const product = findMarketplaceProduct(store, productSlug);
  if (product === undefined) {
    return { title: "Product not found" };
  }

  // The store's own page shows the same product. Search engines list that
  // one, so the two don't compete.
  let mainAddress = storefrontProductHref(store, product.slug);
  if (product.soldIn === "marketplace") {
    mainAddress = marketplaceProductHref(store, product.slug);
  }

  return {
    title: `${product.name} from ${store.name}`,
    description: productPreviewText(product),
    openGraph: productOpenGraph(store, product, "Dwadie"),
    alternates: { canonical: mainAddress },
  };
}

export default function MarketplaceProductPage({
  params,
}: PageProps<"/marketplace/[storeSlug]/[productSlug]">) {
  return (
    <Suspense fallback={
      <PageContainer className="pt-6">
        <p role="status" className="sr-only">Loading product details</p>
        <div aria-hidden="true" className="grid gap-6 md:grid-cols-2 lg:gap-9">
          <div className="aspect-4/3 rounded-2xl bg-muted" />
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

  const product = findMarketplaceProduct(store, productSlug);
  if (product === undefined) {
    // Sold in the store's own shop only (18.1): show it there, so a link in
    // the marketplace cart or an old shared one still works.
    if (findStorefrontProduct(store, productSlug) !== undefined) {
      redirect(storefrontProductHref(store, productSlug));
    }
    notFound();
  }

  const category = marketplaceCategoryOf(store, product);
  const card = toMarketplaceCard(toMarketplaceProduct(store, product));
  const catalog = marketplaceProducts();
  const moreFromStore = catalog.filter((item) => item.vendorSlug === store.slug && item.productSlug !== product.slug);

  // "You may also like": other stores' products that can be bought, this
  // category's first.
  const otherStores = catalog.filter(
    (item) => item.vendorSlug !== store.slug && !isOutOfStock(item.stockCount),
  );
  const related = [
    ...otherStores.filter((item) => item.category === category),
    ...otherStores.filter((item) => item.category !== category),
  ];

  const policies = websiteFor(store).policies
    .filter(({ key }) => key === "delivery" || key === "returns")
    .map(({ key, title, summary }) => ({ title, summary, href: storePolicyHref(store, key) }));

  return (
    <MarketplaceProductDetails
      key={card.id}
      card={card}
      product={product}
      store={store}
      shops={cartShops()}
      category={category}
      moreFromStore={moreFromStore.slice(0, shelfColumns).map(toMarketplaceCard)}
      related={related.slice(0, shelfColumns).map(toMarketplaceCard)}
      policies={policies}
      suggestionSource={marketplaceSuggestionSource()}
    />
  );
}
