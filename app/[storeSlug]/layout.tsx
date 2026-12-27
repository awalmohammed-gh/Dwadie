import type { Metadata } from "next";
import { Fraunces } from "next/font/google";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { StoreNotOpenYet } from "@/components/store-website/StoreNotOpenYet";
import { StoreWebsiteFrame } from "@/components/store-website/StoreWebsiteFrame";
import { storeOpenGraph } from "@/lib/link-preview";
import { storeCategoryLinks, storeProductCards } from "@/lib/store-catalog";
import { storeDeals } from "@/lib/store-home";
import {
  dwadieMarketplaceLink,
  dwadieWebsiteCredit,
  storeDealsHref,
  websiteFor,
} from "@/lib/store-website";
import { findStorefront, isOpen, plannedCategories, sampleStorefronts } from "@/lib/storefront";

// The frame of a store's website (16.13, VS3): every page under the
// store's address (/amasfashion, /amasfashion/shop, its product and cart
// pages, ...) sits inside StoreWebsiteFrame, so they all share the store's
// template (Tech, Boutique, Fresh, Beauty or Artisan) with its colours,
// announcement bar, header and footer.
//
// The browser tab shows the store's name only, without "| Dwadie" (VS3):
// "Ama's Fashion" on the homepage, "Shop | Ama's Fashion" on the others.
//
// A store without products yet has one page, StoreNotOpenYet, at every one
// of its addresses (17.37). Search engines are asked not to list it.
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
    openGraph: storeOpenGraph(store),
    robots: isOpen(store) ? undefined : { index: false },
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

/** Draws nothing. A store that isn't open shows the same page at every
    address, but each address still has its own title, which Next.js can only
    work out when the page is opened. It asks for this mark to allow that
    (node_modules/next/dist/docs/messages/blocking-prerender-metadata-runtime.md). */
async function TitleWhenOpened() {
  await connection();
  return null;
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

  if (!isOpen(store)) {
    return (
      <>
        <StoreNotOpenYet
          store={store}
          builtWebsite={websiteFor(store)}
          willSell={plannedCategories(store)}
          dwadieLinks={[dwadieWebsiteCredit, dwadieMarketplaceLink]}
          headingFontClassName={fraunces.variable}
        />
        <Suspense fallback={null}>
          <TitleWhenOpened />
        </Suspense>
      </>
    );
  }

  const hasDeals = storeDeals(storeProductCards(store)).length > 0;

  return (
    <StoreWebsiteFrame
      store={store}
      builtWebsite={websiteFor(store)}
      categories={storeCategoryLinks(store)}
      dealsHref={hasDeals ? storeDealsHref(store) : undefined}
      headingFontClassName={fraunces.variable}
    >
      {children}
    </StoreWebsiteFrame>
  );
}
