import { notFound } from "next/navigation";
import { drawPreview } from "@/lib/draw-preview";
import { storePreviewPhoto } from "@/lib/link-preview";
import { storeColoursForTemplate } from "@/lib/store-colours";
import { websiteFor } from "@/lib/store-website";
import { findStorefront, sampleStorefronts, storefrontProducts } from "@/lib/storefront";

// The picture shown when a store's website is shared (17.20), for example
// /amasfashion/preview-image: its cover, name, tagline and main colour.
//
// TEMPORARY until there is a backend: changes made in the dashboard stay in
// the vendor's browser, so the picture shows the store's original ones.

// Drawn for every sample store while the site is built.
export function generateStaticParams() {
  return sampleStorefronts.map((store) => ({ storeSlug: store.slug }));
}

export async function GET(
  _request: Request,
  { params }: RouteContext<"/[storeSlug]/preview-image">,
) {
  const { storeSlug } = await params;
  const store = findStorefront(storeSlug);
  if (store === undefined) {
    notFound();
  }

  const website = websiteFor(store);
  return drawPreview({
    photoSrc: storePreviewPhoto(store, storefrontProducts(store)),
    colour: storeColoursForTemplate(website.templateId, website.brandColours).action,
    title: store.name,
    text: website.tagline,
    action: "Order on WhatsApp",
  });
}
