import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StoreCartView } from "@/components/cart/StoreCartView";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { storeProductCards } from "@/lib/store-catalog";
import { websiteFor } from "@/lib/store-website";
import { findStorefront, sampleStorefronts, storefrontProducts } from "@/lib/storefront";

// A store's cart page, for example /amasfashion/cart (11.23, CA2). A Server
// Component: it finds the store and hands it to StoreCartView, which runs
// in the browser, where the shopper's saved cart is (11.21).
// Phase 16: it sits inside the store website's frame (16.34).

// Builds the cart page of each sample store ahead of time, empty: the
// cart itself is filled in the browser. Cache Components needs at least
// one (SVT4).
export function generateStaticParams() {
  return sampleStorefronts.map((store) => ({ storeSlug: store.slug }));
}

// The browser tab reads "Your cart | Ama's Fashion" (the website's layout
// adds the store's name). Search engines are asked not to list it: a
// cart is different for every shopper.
export async function generateMetadata({
  params,
}: PageProps<"/[storeSlug]/cart">): Promise<Metadata> {
  const { storeSlug } = await params;
  const store = findStorefront(storeSlug);

  if (store === undefined) {
    return { title: "Store not found" };
  }

  const { templateId } = websiteFor(store);
  let title = "Your cart";
  if (templateId === "boutique") {
    title = "Your bag";
  }
  if (templateId === "beauty" || templateId === "fragrance") {
    title = "Shopping bag";
  }

  return {
    title,
    robots: { index: false },
  };
}

export default async function StoreCartPage({
  params,
}: PageProps<"/[storeSlug]/cart">) {
  const { storeSlug } = await params;
  const store = findStorefront(storeSlug);

  if (store === undefined) {
    notFound();
  }

  // 64px under the cart, before the footer.
  return (
    <StoreContainer className="pb-16">
      <StoreCartView
        store={store}
        products={storefrontProducts(store)}
        cards={storeProductCards(store)}
        builtTemplateId={websiteFor(store).templateId}
        businessType={websiteFor(store).businessType}
      />
    </StoreContainer>
  );
}
