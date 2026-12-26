import type { Metadata } from "next";
import { formatCedis } from "@/lib/format-price";
import {
  descriptionParts,
  productPhotos,
  productPrice,
  storefrontHref,
  storefrontProductHref,
} from "@/lib/storefront";
import type { StorefrontStore, VendorProduct } from "@/lib/types";

// What WhatsApp, Facebook and others show when someone shares a link: a
// picture, a title and a few words. The title and words are each page's own
// title and description; Next.js copies them into the preview. This file
// adds the picture and the name of the site.
//
// A page's openGraph replaces its layout's whole openGraph, so each one is
// made here, complete.

type OpenGraph = NonNullable<Metadata["openGraph"]>;

/** The size WhatsApp and Facebook ask for, in pixels. */
export const previewPictureSize = { width: 1200, height: 630 };

function openGraph(siteName: string, pictureHref: string, alt: string): OpenGraph {
  return {
    siteName,
    type: "website",
    locale: "en_GH",
    images: [{ url: pictureHref, alt, type: "image/jpeg", ...previewPictureSize }],
  };
}

/** For Dwadie's own pages. */
export function siteOpenGraph(): OpenGraph {
  return openGraph("Dwadie", "/preview-image", "Dwadie: Ghanaian shops and products in one place");
}

/** For every page of a store's website, unless the page has its own. */
export function storeOpenGraph(store: StorefrontStore): OpenGraph {
  return openGraph(store.name, `${storefrontHref(store)}/preview-image`, `${store.name}, ${store.location}`);
}

/** For a product. The marketplace's product page uses it too, with Dwadie
    as the site. */
export function productOpenGraph(
  store: StorefrontStore,
  product: VendorProduct,
  siteName = store.name,
): OpenGraph {
  return openGraph(
    siteName,
    `${storefrontProductHref(store, product.slug)}/preview-image`,
    `${product.name}, ${formatCedis(productPrice(product, undefined).current)}, from ${store.name}`,
  );
}

/** A product's description with its price first: the price is what people
    ask about, and WhatsApp may cut the end. */
export function productPreviewText(product: VendorProduct): string {
  const price = formatCedis(productPrice(product, undefined).current);
  return `${price}. ${descriptionParts(product.description).summary}`;
}

/** Long text cut after a whole word, for a page's description. Search
    engines show about 160 characters. */
export function shortText(text: string, longest = 160): string {
  if (text.length <= longest) {
    return text;
  }
  const cut = text.slice(0, longest);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[.,;:]$/, "")}…`;
}

/** The photo a store's preview shows: its cover, or its first product. */
export function storePreviewPhoto(
  store: StorefrontStore,
  products: VendorProduct[],
): string | undefined {
  return store.coverSrc ?? products.flatMap(productPhotos)[0];
}
