import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetailsAssembly } from "@/components/storefront/ProductDetailsAssembly";
import {
  findStorefront,
  findStorefrontProduct,
  relatedProducts,
  sampleStorefronts,
  storefrontProducts,
} from "@/lib/storefront";

// A product's page in a store, for example /amasfashion/products/ankara-dress
// (10.29, SV2). A Server Component: it finds the store and the product and
// hands them to ProductDetailsAssembly, which runs in the browser.

// The most related products shown under the product (SV17).
const relatedProductCount = 4;

// Builds a page for every published product of every sample store ahead of
// time. Drafts and archived products have no page (SV1).
export function generateStaticParams() {
  return sampleStorefronts.flatMap((store) =>
    storefrontProducts(store).map((product) => ({
      storeSlug: store.slug,
      productSlug: product.slug,
    })),
  );
}

// The browser tab reads "Ankara Dress | Ama's Fashion | Dwadie".
export async function generateMetadata({
  params,
}: PageProps<"/[storeSlug]/products/[productSlug]">): Promise<Metadata> {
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
    title: `${product.name} | ${store.name}`,
    description: product.description,
  };
}

export default async function StoreProductPage({
  params,
}: PageProps<"/[storeSlug]/products/[productSlug]">) {
  const { storeSlug, productSlug } = await params;

  const store = findStorefront(storeSlug);
  if (store === undefined) {
    notFound();
  }

  const product = findStorefrontProduct(store, productSlug);
  if (product === undefined) {
    notFound();
  }

  // key: a new product starts with its own options and a quantity of 1,
  // instead of keeping the last product's choices.
  return (
    <ProductDetailsAssembly
      key={product.slug}
      store={store}
      product={product}
      related={relatedProducts(store, product, relatedProductCount)}
    />
  );
}
