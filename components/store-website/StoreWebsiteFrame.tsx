"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { StoreAnnouncementBar } from "@/components/store-website/StoreAnnouncementBar";
import { StoreSiteFooter } from "@/components/store-website/StoreSiteFooter";
import { StoreSiteHeader } from "@/components/store-website/StoreSiteHeader";
import { StoreTheme } from "@/components/store-website/StoreTheme";
import { ArtisanCheckoutHeader } from "@/components/store-website/artisan/ArtisanCheckoutHeader";
import { BeautyCheckoutHeader } from "@/components/store-website/beauty/BeautyCheckoutHeader";
import { BeautyFooter } from "@/components/store-website/beauty/BeautyFooter";
import { BeautyHeader } from "@/components/store-website/beauty/BeautyHeader";
import { BoutiqueCheckoutHeader } from "@/components/store-website/boutique/BoutiqueCheckoutHeader";
import { BoutiqueFooter } from "@/components/store-website/boutique/BoutiqueFooter";
import { BoutiqueHeader } from "@/components/store-website/boutique/BoutiqueHeader";
import { FragranceCheckoutFooter } from "@/components/store-website/fragrance/FragranceCheckoutFooter";
import { FragranceCheckoutHeader } from "@/components/store-website/fragrance/FragranceCheckoutHeader";
import { FragranceFooter } from "@/components/store-website/fragrance/FragranceFooter";
import { FragranceHeader } from "@/components/store-website/fragrance/FragranceHeader";
import { FreshCheckoutHeader } from "@/components/store-website/fresh/FreshCheckoutHeader";
import { FreshFooter } from "@/components/store-website/fresh/FreshFooter";
import { FreshHeader } from "@/components/store-website/fresh/FreshHeader";
import { TechCheckoutHeader } from "@/components/store-website/tech/TechCheckoutHeader";
import { TechFooter } from "@/components/store-website/tech/TechFooter";
import { TechHeader } from "@/components/store-website/tech/TechHeader";
import { useStoreWebsite } from "@/components/store-website/useStoreWebsite";
import { storeCheckoutHref } from "@/lib/store-website";
import { storeGreetingMessage } from "@/lib/storefront";
import type { StoreCategoryLink, StorefrontStore, StoreWebsite } from "@/lib/types";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

// What every page of a store's website shares (16.13, 17.10):
//
//   StoreTheme  the template's colours and heading font, with the vendor's
//               own colours when chosen (16.5)
//   header      the announcement bar, logo, links, search, wishlist and cart
//   main        the page itself
//   footer      links, contact and the small Dwadie links
//
// Each template (Tech, Boutique, Fresh, Beauty, Fragrance) has its own header
// and footer. Artisan uses StoreAnnouncementBar, StoreSiteHeader and
// StoreSiteFooter. Each template's checkout (17.35) has a shorter header, and
// the same footer as its other pages (Fragrance's is shorter).
//
// Client Component: it shows the vendor's edited website when this browser
// has one (useStoreWebsite).

type StoreWebsiteFrameProps = {
  store: StorefrontStore;
  /** The website the page was built with (websiteFor). */
  builtWebsite: StoreWebsite;
  categories: StoreCategoryLink[];
  /** The deals page (17.34). Only the Tech, Boutique, Beauty and Fragrance
      designs link to it. Left out when nothing is discounted. */
  dealsHref?: string;
  /** The serif heading font's class (StoreTheme). */
  headingFontClassName: string;
  children: ReactNode;
};

export function StoreWebsiteFrame({
  store,
  builtWebsite,
  categories,
  dealsHref,
  headingFontClassName,
  children,
}: StoreWebsiteFrameProps) {
  const website = useStoreWebsite(builtWebsite);
  const isCheckout = usePathname() === storeCheckoutHref(store);

  // The store with the logo saved in the Branding tab, if any (17.18).
  let shownStore = store;
  if (website.pictures !== undefined) {
    shownStore = { ...store, logoSrc: website.pictures.logo };
  }

  // Undefined when the store's number can't be used (11.18).
  const whatsAppHref = buildWhatsAppUrl(store.whatsAppNumber, storeGreetingMessage(store));

  // The announcement bar can be switched off for the whole website.
  const announcementEnabled = website.sectionVisibility?.announcement !== false;
  const announcementMessage = announcementEnabled ? website.announcement : undefined;
  const announcementWhatsApp = announcementEnabled ? whatsAppHref : undefined;
  const showArtisanAnnouncement =
    announcementMessage !== undefined || announcementWhatsApp !== undefined;

  return (
    <StoreTheme
      templateId={website.templateId}
      brandColours={website.brandColours}
      headingFontClassName={headingFontClassName}
    >
      {website.templateId === "tech" && isCheckout && (
        <TechCheckoutHeader store={shownStore} whatsAppHref={whatsAppHref} />
      )}

      {website.templateId === "tech" && !isCheckout && (
        <TechHeader
          store={shownStore}
          categories={categories}
          dealsHref={dealsHref}
          announcement={announcementMessage}
          whatsAppHref={announcementWhatsApp}
        />
      )}

      {website.templateId === "boutique" && isCheckout && (
        <BoutiqueCheckoutHeader store={shownStore} whatsAppHref={whatsAppHref} />
      )}

      {website.templateId === "boutique" && !isCheckout && (
        <BoutiqueHeader
          store={shownStore}
          categories={categories}
          featuredSlugs={website.featuredCategorySlugs}
          offersHref={dealsHref}
          announcement={announcementMessage}
          whatsAppHref={announcementWhatsApp}
        />
      )}

      {website.templateId === "fresh" && isCheckout && (
        <FreshCheckoutHeader store={shownStore} whatsAppHref={whatsAppHref} />
      )}

      {website.templateId === "fresh" && !isCheckout && (
        <FreshHeader
          store={shownStore}
          categories={categories}
          tagline={website.tagline}
          announcement={announcementMessage}
          whatsAppHref={announcementWhatsApp}
        />
      )}

      {website.templateId === "beauty" && isCheckout && (
        <BeautyCheckoutHeader store={shownStore} whatsAppHref={whatsAppHref} />
      )}

      {website.templateId === "beauty" && !isCheckout && (
        <BeautyHeader
          store={shownStore}
          categories={categories}
          offersHref={dealsHref}
          announcement={announcementMessage}
          whatsAppHref={announcementWhatsApp}
        />
      )}

      {website.templateId === "fragrance" && isCheckout && (
        <FragranceCheckoutHeader store={shownStore} whatsAppHref={whatsAppHref} />
      )}

      {website.templateId === "fragrance" && !isCheckout && (
        <FragranceHeader
          store={shownStore}
          categories={categories}
          offersHref={dealsHref}
          announcement={announcementMessage}
          whatsAppHref={announcementWhatsApp}
          hasOwnColour={website.brandColours?.primary !== undefined}
        />
      )}

      {website.templateId === "artisan" && isCheckout && (
        <ArtisanCheckoutHeader store={shownStore} whatsAppHref={whatsAppHref} />
      )}

      {website.templateId === "artisan" && !isCheckout && (
        <>
          {showArtisanAnnouncement && (
            <StoreAnnouncementBar
              message={website.announcement}
              whatsAppHref={whatsAppHref}
            />
          )}
          <StoreSiteHeader store={shownStore} logoSrc={shownStore.logoSrc} categories={categories} />
        </>
      )}

      {/* flex-1 keeps the footer anchored at the bottom even on short pages. */}
      <main className="flex-1">{children}</main>

      {website.templateId === "tech" && (
        <TechFooter
          store={shownStore}
          website={website}
          categories={categories}
          dealsHref={dealsHref}
        />
      )}

      {website.templateId === "boutique" && (
        <BoutiqueFooter
          store={shownStore}
          website={website}
          categories={categories}
          offersHref={dealsHref}
        />
      )}

      {website.templateId === "fresh" && (
        <FreshFooter
          store={shownStore}
          website={website}
          categories={categories}
        />
      )}

      {website.templateId === "beauty" && (
        <BeautyFooter
          store={shownStore}
          website={website}
          categories={categories}
          offersHref={dealsHref}
        />
      )}

      {website.templateId === "fragrance" && isCheckout && (
        <FragranceCheckoutFooter store={shownStore} website={website} />
      )}

      {website.templateId === "fragrance" && !isCheckout && (
        <FragranceFooter
          store={shownStore}
          website={website}
          categories={categories}
          offersHref={dealsHref}
        />
      )}

      {website.templateId === "artisan" && (
        <StoreSiteFooter
          store={shownStore}
          website={website}
          categories={categories}
        />
      )}
    </StoreTheme>
  );
}
