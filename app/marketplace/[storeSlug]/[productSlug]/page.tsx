import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/Footer";
import { PageContainer } from "@/components/layout/PageContainer";
import { MarketplaceSoldBy } from "@/components/marketplace/MarketplaceSoldBy";
import { MarketplaceTopBar } from "@/components/marketplace/MarketplaceTopBar";
import { ProductDetailsAssembly } from "@/components/storefront/ProductDetailsAssembly";
import { productOpenGraph, productPreviewText } from "@/lib/link-preview";
import {
  findStorefront,
  findStorefrontProduct,
  relatedProducts,
  sampleStorefronts,
  storefrontHref,
  storefrontProductHref,
  storefrontProducts,
} from "@/lib/storefront";

// A product's page on the Dwadie marketplace, for example
// /marketplace/amasfashion/ankara-dress (16.39, decision VS10).
//
// The marketplace is where shoppers discover products; this page is
// Dwadie's, with Dwadie's bar and footer and colours. It shows the same
// product parts as the store's own product page (ProductDetailsAssembly,
// reading the same product), says clearly who sells it ("Sold by"), and
// leads to the store's website. Ordering works as on the store's page:
// the order goes to the store on WhatsApp, and the cart is the store's.
//
// Server Component: it finds the store and product and hands them on.

// The most related products shown under the product (SV17).
const relatedProductCount = 4;

// 64px under the related products, before the footer.
const pageSpacing = "pb-16";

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

export default async function MarketplaceProductPage({
  params,
}: PageProps<"/marketplace/[storeSlug]/[productSlug]">) {
  const { storeSlug, productSlug } = await params;

  const store = findStorefront(storeSlug);
  if (store === undefined) {
    notFound();
  }

  const product = findStorefrontProduct(store, productSlug);
  if (product === undefined) {
    notFound();
  }

  const storeHref = storefrontHref(store);

  // key: a new product starts with its own options and a quantity of 1.
  return (
    <div className="flex min-h-full flex-col bg-surface">
      <MarketplaceTopBar />

      <main className="flex-1">
        <PageContainer className={pageSpacing}>
          <ProductDetailsAssembly
            key={`${store.slug}-${product.slug}`}
            store={store}
            product={product}
            related={relatedProducts(store, product, relatedProductCount)}
            breadcrumbItems={[
              { label: "Marketplace", href: "/marketplace" },
              { label: store.name, href: storeHref },
            ]}
            extraDetails={<MarketplaceSoldBy store={store} storeHref={storeHref} />}
          />
        </PageContainer>
      </main>

      <Footer />
    </div>
  );
}
