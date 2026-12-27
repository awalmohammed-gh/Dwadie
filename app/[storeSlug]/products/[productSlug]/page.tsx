import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { ProductDetailsAssembly } from "@/components/storefront/ProductDetailsAssembly";
import { productOpenGraph, productPreviewText } from "@/lib/link-preview";
import { categoryOfProduct, toStoreProductCard } from "@/lib/store-catalog";
import { marketplaceProductHref } from "@/lib/marketplace-listings";
import { storeCollectionHref, websiteFor } from "@/lib/store-website";
import {
  findMarketplaceProduct,
  findStorefront,
  findStorefrontProduct,
  relatedProducts,
  sampleStorefronts,
  storefrontHref,
  storefrontProducts,
} from "@/lib/storefront";
import type { StoreMenuLink } from "@/lib/types";

// A product's page in a store, for example /amasfashion/products/ankara-dress
// (10.29, SV2). A Server Component: it finds the store and the product and
// hands them to ProductDetailsAssembly, which runs in the browser.
//
// Phase 16: the page sits inside the store website's frame (16.34), and
// its breadcrumbs show Home, then the product's category when it is listed
// (16.25), e.g. "Home > Dresses > Ankara Dress".

// The most related products shown under the product (SV17).
const relatedProductCount = 5;

// 64px under the related products, before the footer.
const pageSpacing = "pb-16";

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

// The browser tab reads "Ankara Dress | Ama's Fashion": the website's
// layout adds the store's name.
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
    title: product.name,
    description: productPreviewText(product),
    openGraph: productOpenGraph(store, product),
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
    // Sold on the marketplace only (18.1): show it there.
    if (findMarketplaceProduct(store, productSlug) !== undefined) {
      redirect(marketplaceProductHref(store, productSlug));
    }
    notFound();
  }

  // Home, then the product's category when the website lists it.
  const breadcrumbItems: StoreMenuLink[] = [{ label: "Home", href: storefrontHref(store) }];
  const category = categoryOfProduct(store, product);
  let categoryHref: string | undefined;
  if (category !== undefined) {
    categoryHref = storeCollectionHref(store, category.slug);
    breadcrumbItems.push({ label: category.name, href: categoryHref });
  }

  const relatedCards = relatedProducts(store, product, relatedProductCount).map(
    (relatedProduct) => toStoreProductCard(store, relatedProduct),
  );

  // key: a new product starts with its own options and a quantity of 1,
  // instead of keeping the last product's choices.
  return (
    <StoreContainer className={pageSpacing}>
      <ProductDetailsAssembly
        key={product.slug}
        store={store}
        builtWebsite={websiteFor(store)}
        product={product}
        relatedCards={relatedCards}
        breadcrumbItems={breadcrumbItems}
        categoryHref={categoryHref}
      />
    </StoreContainer>
  );
}
