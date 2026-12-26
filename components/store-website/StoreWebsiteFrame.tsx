"use client";

import type { ReactNode } from "react";
import { StoreAnnouncementBar } from "@/components/store-website/StoreAnnouncementBar";
import { StoreSiteFooter } from "@/components/store-website/StoreSiteFooter";
import { StoreSiteHeader } from "@/components/store-website/StoreSiteHeader";
import { StoreTheme } from "@/components/store-website/StoreTheme";
import { useStoreWebsite } from "@/components/store-website/useStoreWebsite";
import { storeGreetingMessage } from "@/lib/storefront";
import type { StoreCategoryLink, StorefrontStore, StoreWebsite } from "@/lib/types";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

// What every page of a store's website shares (16.13, 17.10):
//
//   StoreTheme            the store's colours, serif headings, cream (16.5)
//   StoreAnnouncementBar  the store's message and WhatsApp link (16.44)
//   StoreSiteHeader       logo, main links, search, wishlist, cart (16.11)
//   main                  the page itself
//   StoreSiteFooter       links, contact, the two small Dwadie links (16.12)
//
// Client Component: it shows the vendor's edited website when this browser
// has one (useStoreWebsite).

type StoreWebsiteFrameProps = {
  store: StorefrontStore;
  /** The website the page was built with (websiteFor). */
  builtWebsite: StoreWebsite;
  categories: StoreCategoryLink[];
  /** The serif heading font's class (StoreTheme). */
  headingFontClassName: string;
  children: ReactNode;
};

export function StoreWebsiteFrame({
  store,
  builtWebsite,
  categories,
  headingFontClassName,
  children,
}: StoreWebsiteFrameProps) {
  const website = useStoreWebsite(builtWebsite);

  // The logo saved in the Branding tab, or the store's own (17.18).
  const logoSrc = website.pictures === undefined ? store.logoSrc : website.pictures.logo;

  // Undefined when the store's number can't be used (11.18).
  const whatsAppHref = buildWhatsAppUrl(store.whatsAppNumber, storeGreetingMessage(store));
  const showAnnouncementBar =
    website.announcement !== undefined || whatsAppHref !== undefined;

  return (
    <StoreTheme
      brandColours={website.brandColours}
      headingFontClassName={headingFontClassName}
    >
      {showAnnouncementBar && (
        <StoreAnnouncementBar message={website.announcement} whatsAppHref={whatsAppHref} />
      )}

      <StoreSiteHeader store={store} logoSrc={logoSrc} categories={categories} />

      {/* flex-1: short pages still push the footer to the bottom. */}
      <main className="flex-1">{children}</main>

      <StoreSiteFooter store={store} website={website} categories={categories} />
    </StoreTheme>
  );
}
