import { notFound } from "next/navigation";
import { StoreFeaturedCategories } from "@/components/store-website/StoreFeaturedCategories";
import { StoreFeaturedProducts } from "@/components/store-website/StoreFeaturedProducts";
import { StoreHero } from "@/components/store-website/StoreHero";
import { StoreHighlights } from "@/components/store-website/StoreHighlights";
import { StorePromotionBanner } from "@/components/store-website/StorePromotionBanner";
import { StoreStoryPreview } from "@/components/store-website/StoreStoryPreview";
import { StoreWhatsAppHelp } from "@/components/store-website/StoreWhatsAppHelp";
import { TechHero } from "@/components/store-website/tech/TechHero";
import { layoutStyleFor } from "@/lib/store-business-types";
import { cardsForSlugs, categoryLinksForSlugs } from "@/lib/store-catalog";
import {
  destinationHref,
  storeAboutHref,
  storeShopHref,
  websiteFor,
} from "@/lib/store-website";
import {
  findStorefront,
  sampleStorefronts,
  storeGreetingMessage,
} from "@/lib/storefront";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

// A store's homepage, for example /amasfashion (16.20, VS2): the store's
// marketing page, inside the website's frame (the layout). The product
// list that used to be here is now the shop (/amasfashion/shop, 16.22).
//
//   StoreHero                heading, sentence, buttons, photo (16.46)
//   StoreHighlights          reasons to buy, one slim strip (16.47)
//   StoreFeaturedCategories  the chosen collections (16.48)
//   StoreFeaturedProducts    the chosen products (16.18)
//   StorePromotionBanner     the promotion, when there is one (16.50)
//   StoreStoryPreview        the start of the store's story (16.51)
//   StoreWhatsAppHelp        "Need help choosing?", when WhatsApp works (16.52)
//
// The browser tab shows only the store's name (the layout's title).
//
// Server Component: it reads the store's content and data.

export function generateStaticParams() {
  return sampleStorefronts.map((store) => ({ storeSlug: store.slug }));
}

export default async function StoreHomePage({ params }: PageProps<"/[storeSlug]">) {
  const { storeSlug } = await params;
  const store = findStorefront(storeSlug);

  if (store === undefined) {
    notFound();
  }

  const website = websiteFor(store);
  const layoutStyle = layoutStyleFor(website.businessType);
  const shopHref = storeShopHref(store);

  // The hero's second button, when it has one.
  let secondaryActionHref: string | undefined;
  if (website.hero.secondaryAction !== undefined) {
    secondaryActionHref = destinationHref(store, website.hero.secondaryAction.to);
  }

  // Undefined when the store's number can't be used (11.18).
  const whatsAppHref = buildWhatsAppUrl(store.whatsAppNumber, storeGreetingMessage(store));

  return (
    <>
      {website.templateId === "tech" ? (
        <TechHero
          hero={website.hero}
          actionHref={destinationHref(store, website.hero.action.to)}
          secondaryActionHref={secondaryActionHref}
        />
      ) : (
        <StoreHero
          hero={website.hero}
          actionHref={destinationHref(store, website.hero.action.to)}
          secondaryActionHref={secondaryActionHref}
          layout={layoutStyle.heroLayout}
        />
      )}

      <StoreHighlights storeName={store.name} highlights={website.highlights} />

      <StoreFeaturedCategories
        categories={categoryLinksForSlugs(store, website.featuredCategorySlugs)}
        shopHref={shopHref}
      />

      <StoreFeaturedProducts
        cards={cardsForSlugs(store, website.featuredProductSlugs)}
        storeSlug={store.slug}
        layoutStyle={layoutStyle}
        shopHref={shopHref}
      />

      {website.promotion !== undefined && (
        <StorePromotionBanner
          promotion={website.promotion}
          actionHref={destinationHref(store, website.promotion.action.to)}
        />
      )}

      <StoreStoryPreview story={website.story} aboutHref={storeAboutHref(store)} />

      <StoreWhatsAppHelp whatsAppHref={whatsAppHref} />
    </>
  );
}
