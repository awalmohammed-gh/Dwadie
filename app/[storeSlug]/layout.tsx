import type { Metadata } from "next";
import { Fraunces } from "next/font/google";
import { notFound } from "next/navigation";
import { StoreAnnouncementBar } from "@/components/store-website/StoreAnnouncementBar";
import { StoreSiteFooter } from "@/components/store-website/StoreSiteFooter";
import { StoreSiteHeader } from "@/components/store-website/StoreSiteHeader";
import { StoreTheme } from "@/components/store-website/StoreTheme";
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

// The frame of a store's website (16.13, VS3): every page under the
// store's address (/amasfashion, /amasfashion/shop, its product and cart
// pages, ...) sits inside it, so they all share:
//
//   StoreTheme            the store's colours, serif headings, cream (16.5)
//   StoreAnnouncementBar  the store's message and WhatsApp link (16.44)
//   StoreSiteHeader       logo, main links, search, wishlist, cart (16.11)
//   main                  the page itself
//   StoreSiteFooter       links, contact, the two small Dwadie links (16.12)
//
// The browser tab shows the store's name only, without "| Dwadie" (VS3):
// "Ama's Fashion" on the homepage, "Shop | Ama's Fashion" on the others.
//
// Server Component: it finds the store once for all its pages.

// The serif heading font of every store website (16.42). Loaded here, not
// in the root layout, so Dwadie's own pages never download it. Fraunces
// is a variable font, so every weight comes in one file. next/font serves
// it from this website, with no request to Google from the visitor.
const fraunces = Fraunces({
  variable: "--font-store-heading",
  subsets: ["latin"],
  display: "swap",
});

// Builds every sample store's frame ahead of time. Cache Components needs
// at least one. Any other address is checked when it is asked for, and
// shows the not found page if no store has it.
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

  // absolute: the root layout's "| Dwadie" is not added (VS3).
  // template: each page's own title is followed by the store's name.
  return {
    title: {
      absolute: store.name,
      template: `%s | ${store.name}`,
    },
    description: store.description,
  };
}

export default async function StoreWebsiteLayout({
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

  // Undefined when the store's number can't be used (11.18).
  const whatsAppHref = buildWhatsAppUrl(store.whatsAppNumber, storeGreetingMessage(store));
  // Respect the vendor's optional announcement visibility flag.
  const announcementEnabled = website.sectionVisibility?.announcement !== false;
  const showAnnouncementBar =
    announcementEnabled &&
    (website.announcement !== undefined || whatsAppHref !== undefined);

  return (
    <StoreTheme
      templateId={website.templateId}
      brandColours={website.brandColours}
      headingFontClassName={fraunces.variable}
    >
      {website.templateId === "tech" ? (
        <TechHeader
          store={store}
          categories={categories}
          announcement={announcementEnabled ? website.announcement : undefined}
          whatsAppHref={announcementEnabled ? whatsAppHref : undefined}
        />
      ) : (
        <>
          {showAnnouncementBar && (
            <StoreAnnouncementBar
              message={website.announcement}
              whatsAppHref={whatsAppHref}
            />
          )}
          <StoreSiteHeader store={store} categories={categories} />
        </>
      )}

      {/* flex-1: short pages still push the footer to the bottom. */}
      <main className="flex-1">{children}</main>

      {website.templateId === "tech" ? (
        <TechFooter
          store={store}
          website={website}
          categories={categories}
        />
      ) : (
        <StoreSiteFooter
          store={store}
          website={website}
          categories={categories}
        />
      )}
    </StoreTheme>
  );
}
