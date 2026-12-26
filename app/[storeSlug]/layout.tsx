import type { Metadata } from "next";
import { Suspense } from "react";
import { Fraunces } from "next/font/google";
import { notFound } from "next/navigation";
import { StoreAnnouncementBar } from "@/components/store-website/StoreAnnouncementBar";
import { StoreSiteFooter } from "@/components/store-website/StoreSiteFooter";
import { StoreSiteHeader } from "@/components/store-website/StoreSiteHeader";
import { StoreTheme } from "@/components/store-website/StoreTheme";
import { BeautyFooter } from "@/components/store-website/beauty/BeautyFooter";
import { BeautyHeader } from "@/components/store-website/beauty/BeautyHeader";
import { BoutiqueFooter } from "@/components/store-website/boutique/BoutiqueFooter";
import { BoutiqueHeader } from "@/components/store-website/boutique/BoutiqueHeader";
import { FreshFooter } from "@/components/store-website/fresh/FreshFooter";
import { FreshHeader } from "@/components/store-website/fresh/FreshHeader";
import { TechFooter } from "@/components/store-website/tech/TechFooter";
import { TechHeader } from "@/components/store-website/tech/TechHeader";
import { storeCategoryLinks } from "@/lib/store-catalog";
import { websiteFor } from "@/lib/store-website";
import {
  findStorefront,
  sampleStorefronts,
  storeGreetingMessage,
} from "@/lib/storefront";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

// The shared frame around every page of a vendor's website (16.13, VS3):
// wraps `/[storeSlug]` and all internal pages (`/shop`, `/collections/*`,
// `/products/*`, `/search`, `/wishlist`, `/cart`, `/about`, `/contact`,
// `/faq` and `/policies/*`) in the vendor's active website template
// (Tech, Boutique, Fresh, Beauty or Artisan).
//
// Browser tab title omits "| Dwadie" (VS3): shows the store name on its
// homepage and "Page | Store" on internal pages.
//
// Server Component: resolves the store and template once per request.

const fraunces = Fraunces({
  variable: "--font-store-heading",
  subsets: ["latin"],
  display: "swap",
});

export function generateStaticParams() {
  return sampleStorefronts.map((store) => ({ storeSlug: store.slug }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[storeSlug]">): Promise<Metadata> {
  const { storeSlug } = await params;
  const store = findStorefront(storeSlug);

  if (store === undefined) {
    return { title: "Store not found" };
  }

  return {
    title: {
      absolute: store.name,
      template: `%s | ${store.name}`,
    },
    description: store.description,
  };
}

export default function StoreWebsiteLayout(props: LayoutProps<"/[storeSlug]">) {
  return (
    <Suspense fallback={
      <p role="status" className="mx-auto w-full max-w-330 px-4 py-8 text-sm text-muted-foreground">
        Loading store…
      </p>
    }>
      <StoreWebsite {...props} />
    </Suspense>
  );
}

async function StoreWebsite({
  children,
  params,
}: LayoutProps<"/[storeSlug]">) {
  const { storeSlug } = await params;
  const store = findStorefront(storeSlug);

  if (store === undefined) {
    notFound();
  }

  const website = websiteFor(store);
  const categories = storeCategoryLinks(store);

  const whatsAppHref = buildWhatsAppUrl(
    store.whatsAppNumber,
    storeGreetingMessage(store),
  );
  const announcementEnabled = website.sectionVisibility?.announcement !== false;
  const announcementMessage = announcementEnabled
    ? website.announcement
    : undefined;
  const announcementWhatsApp = announcementEnabled ? whatsAppHref : undefined;
  const showArtisanAnnouncement =
    announcementEnabled &&
    (website.announcement !== undefined || whatsAppHref !== undefined);

  return (
    <StoreTheme
      templateId={website.templateId}
      brandColours={website.brandColours}
      headingFontClassName={fraunces.variable}
    >
      {website.templateId === "tech" && (
        <TechHeader
          store={store}
          categories={categories}
          announcement={announcementMessage}
          whatsAppHref={announcementWhatsApp}
        />
      )}

      {website.templateId === "boutique" && (
        <BoutiqueHeader
          store={store}
          categories={categories}
          announcement={announcementMessage}
          whatsAppHref={announcementWhatsApp}
        />
      )}

      {website.templateId === "fresh" && (
        <FreshHeader
          store={store}
          categories={categories}
          tagline={website.tagline}
          announcement={announcementMessage}
          whatsAppHref={announcementWhatsApp}
        />
      )}

      {website.templateId === "beauty" && (
        <BeautyHeader
          store={store}
          categories={categories}
          announcement={announcementMessage}
          whatsAppHref={announcementWhatsApp}
        />
      )}

      {website.templateId === "artisan" && (
        <>
          {showArtisanAnnouncement && (
            <StoreAnnouncementBar
              message={website.announcement}
              whatsAppHref={whatsAppHref}
            />
          )}
          <StoreSiteHeader store={store} categories={categories} />
        </>
      )}

      {/* flex-1 keeps the footer anchored at the bottom even on short pages. */}
      <main className="flex-1">{children}</main>

      {website.templateId === "tech" && (
        <TechFooter
          store={store}
          website={website}
          categories={categories}
        />
      )}

      {website.templateId === "boutique" && (
        <BoutiqueFooter
          store={store}
          website={website}
          categories={categories}
        />
      )}

      {website.templateId === "fresh" && (
        <FreshFooter
          store={store}
          website={website}
          categories={categories}
        />
      )}

      {website.templateId === "beauty" && (
        <BeautyFooter
          store={store}
          website={website}
          categories={categories}
        />
      )}

      {website.templateId === "artisan" && (
        <StoreSiteFooter
          store={store}
          website={website}
          categories={categories}
        />
      )}
    </StoreTheme>
  );
}
