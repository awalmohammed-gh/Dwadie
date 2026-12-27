"use client";

import { StoreOpeningSoon } from "@/components/store-website/StoreOpeningSoon";
import { useStoreWebsite } from "@/components/store-website/useStoreWebsite";
import { storefrontHref } from "@/lib/storefront";
import type { StorefrontStore, StoreWebsite } from "@/lib/types";

// Every page of a store with no products yet (17.37): the layout shows this
// instead of the website, so its shop, search and bag all say the store is
// opening soon.
//
// Client Component: it shows the vendor's edited website when this browser
// has one (useStoreWebsite).

type StoreNotOpenYetProps = {
  store: StorefrontStore;
  /** The website the page was built with (websiteFor). */
  builtWebsite: StoreWebsite;
  willSell: string[];
  dwadieLinks: { label: string; href: string }[];
  headingFontClassName: string;
};

export function StoreNotOpenYet({ store, builtWebsite, ...rest }: StoreNotOpenYetProps) {
  const website = useStoreWebsite(builtWebsite);

  // The store with the pictures saved in the Branding tab, if any (17.18).
  let shownStore = store;
  if (website.pictures !== undefined) {
    const { logo, cover } = website.pictures;
    shownStore = { ...store, logoSrc: logo, coverSrc: cover };
  }

  // Until the vendor writes a story, it is only the description again.
  const { heading, paragraphs } = website.story;
  const hasOwnStory = paragraphs.length > 0 && paragraphs.join() !== store.description;

  return (
    <StoreOpeningSoon
      store={shownStore}
      templateId={website.templateId}
      brandColours={website.brandColours}
      story={hasOwnStory ? { heading, paragraphs } : undefined}
      homeHref={storefrontHref(store)}
      {...rest}
    />
  );
}
