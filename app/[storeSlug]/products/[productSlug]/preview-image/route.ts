import { notFound } from "next/navigation";
import { drawPreview } from "@/lib/draw-preview";
import { formatCedis } from "@/lib/format-price";
import { storeColoursForTemplate } from "@/lib/store-colours";
import { websiteFor } from "@/lib/store-website";
import {
  findStorefront,
  findStorefrontProduct,
  productPhotos,
  productPrice,
  sampleStorefronts,
  storefrontProducts,
} from "@/lib/storefront";

// The picture shown when a product is shared (17.20), for example
// /amasfashion/products/ankara-dress/preview-image: its photo, name, store
// and price.

// Drawn for every published product while the site is built.
export function generateStaticParams() {
  return sampleStorefronts.flatMap((store) =>
    storefrontProducts(store).map((product) => ({
      storeSlug: store.slug,
      productSlug: product.slug,
    })),
  );
}

export async function GET(
  _request: Request,
  { params }: RouteContext<"/[storeSlug]/products/[productSlug]/preview-image">,
) {
  const { storeSlug, productSlug } = await params;
  const store = findStorefront(storeSlug);
  const product = store && findStorefrontProduct(store, productSlug);
  if (store === undefined || product === undefined) {
    notFound();
  }

  const price = productPrice(product, undefined);
  const isOutOfStock = product.availability === "out_of_stock";
  const website = websiteFor(store);
  return drawPreview({
    photoSrc: productPhotos(product)[0],
    colour: storeColoursForTemplate(website.templateId, website.brandColours).action,
    eyebrow: store.name,
    title: product.name,
    price: formatCedis(price.current),
    oldPrice: price.original === undefined ? undefined : formatCedis(price.original),
    action: isOutOfStock ? "Out of stock" : "Order on WhatsApp",
  });
}
