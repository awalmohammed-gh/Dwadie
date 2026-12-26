import type { MetadataRoute } from "next";
import { siteAddress } from "@/lib/site-address";
import { storeCategoryLinks } from "@/lib/store-catalog";
import {
  storeAboutHref,
  storeCollectionHref,
  storeContactHref,
  storeFaqHref,
  storePolicyHref,
  storeShopHref,
  websiteFor,
} from "@/lib/store-website";
import {
  sampleStorefronts,
  storefrontHref,
  storefrontProductHref,
  storefrontProducts,
} from "@/lib/storefront";
import type { StorefrontStore } from "@/lib/types";

// The list of pages for search engines, at /sitemap.xml (17.20): every page
// they may show, so none waits to be found through a link.
//
// Left out: private pages (dashboard, admin, carts), search results, and the
// marketplace's product pages, which name the store's own page as the main
// one. tests/browser/links.test.ts fails when a page is missing here.

const dwadiePages = [
  "/",
  "/marketplace",
  "/start-selling",
  "/about",
  "/contact",
  "/help",
  "/sign-up",
  "/sign-in",
];

function storePages(store: StorefrontStore): string[] {
  return [
    storefrontHref(store),
    storeShopHref(store),
    storeAboutHref(store),
    storeContactHref(store),
    storeFaqHref(store),
    ...storeCategoryLinks(store).map((category) => storeCollectionHref(store, category.slug)),
    ...storefrontProducts(store).map((product) => storefrontProductHref(store, product.slug)),
    ...websiteFor(store).policies.map((policy) => storePolicyHref(store, policy.key)),
  ];
}

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [...dwadiePages, ...sampleStorefronts.flatMap(storePages)];
  return pages.map((page) => ({ url: new URL(page, siteAddress()).href }));
}
