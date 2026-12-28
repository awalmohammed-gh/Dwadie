import type { MetadataRoute } from "next";
import { siteAddress } from "@/lib/site-address";
import { storeCategoryLinks, storeProductCards } from "@/lib/store-catalog";
import { storeDeals } from "@/lib/store-home";
import { severalKinds } from "@/lib/store-kinds";
import {
  storeAboutHref,
  storeCollectionHref,
  storeCollectionsHref,
  storeConcernHref,
  storeContactHref,
  storeDealsHref,
  storeFaqHref,
  storePolicyHref,
  storeShopHref,
  websiteFor,
} from "@/lib/store-website";
import {
  openStorefronts,
  storefrontHref,
  storefrontProductHref,
  storefrontProducts,
} from "@/lib/storefront";
import type { StorefrontStore } from "@/lib/types";

// The list of pages for search engines, at /sitemap.xml (17.20): every page
// they may show, so none waits to be found through a link.
//
// Left out: private pages (dashboard, admin, carts), search results, stores
// that aren't open yet (17.37), and the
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

/** The deals page, for a store whose design links to it and that has discounts
    to show (17.34). */
function storeDealsPages(store: StorefrontStore): string[] {
  const hasDeals = storeDeals(storeProductCards(store)).length > 0;
  const linksToDeals = ["tech", "boutique", "beauty", "fragrance", "artisan"].includes(
    websiteFor(store).templateId,
  );
  return hasDeals && linksToDeals ? [storeDealsHref(store)] : [];
}

/** Beauty is the only design with pages for a shopper's concerns (17.35). */
function storeConcernPages(store: StorefrontStore): string[] {
  const { templateId, promotionalCollections = [] } = websiteFor(store);
  if (templateId !== "beauty") {
    return [];
  }
  return promotionalCollections.map(({ id }) => storeConcernHref(store, id));
}

/** The categories, the page with all of them, and the kinds of products in a
    store with several (17.38). */
function storeCategoryPages(store: StorefrontStore): string[] {
  const categories = storeCategoryLinks(store);
  return [
    ...categories.map(({ slug }) => storeCollectionHref(store, slug)),
    ...(categories.length > 1 ? [storeCollectionsHref(store)] : []),
    ...severalKinds(store, categories).map(({ href }) => href),
  ];
}

function storePages(store: StorefrontStore): string[] {
  return [
    storefrontHref(store),
    storeShopHref(store),
    storeAboutHref(store),
    storeContactHref(store),
    storeFaqHref(store),
    ...storeDealsPages(store),
    ...storeConcernPages(store),
    ...storeCategoryPages(store),
    ...storefrontProducts(store).map((product) => storefrontProductHref(store, product.slug)),
    ...websiteFor(store).policies.map((policy) => storePolicyHref(store, policy.key)),
  ];
}

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [...dwadiePages, ...openStorefronts().flatMap(storePages)];
  return pages.map((page) => ({ url: new URL(page, siteAddress()).href }));
}
