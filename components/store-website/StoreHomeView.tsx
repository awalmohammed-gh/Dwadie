"use client";

import { StoreFeaturedCategories } from "@/components/store-website/StoreFeaturedCategories";
import { StoreFeaturedProducts } from "@/components/store-website/StoreFeaturedProducts";
import { StoreHero } from "@/components/store-website/StoreHero";
import { StoreHighlights } from "@/components/store-website/StoreHighlights";
import { StorePromotionBanner } from "@/components/store-website/StorePromotionBanner";
import { StoreStoryPreview } from "@/components/store-website/StoreStoryPreview";
import { StoreWhatsAppHelp } from "@/components/store-website/StoreWhatsAppHelp";
import { useStoreWebsite } from "@/components/store-website/useStoreWebsite";
import { layoutStyleFor } from "@/lib/store-business-types";
import { pickBySlug } from "@/lib/store-catalog";
import { destinationHref, storeAboutHref, storeShopHref } from "@/lib/store-website";
import { storeGreetingMessage } from "@/lib/storefront";
import type {
  StoreCategoryLink,
  StorefrontStore,
  StoreProductCard,
  StoreWebsite,
} from "@/lib/types";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

// A store's homepage sections, in order (16.20, 17.10):
//
//   StoreHero                heading, sentence, buttons, photo (16.46)
//   StoreHighlights          reasons to buy, one slim strip (16.47)
//   StoreFeaturedCategories  the chosen collections (16.48)
//   StoreFeaturedProducts    the chosen products (16.18)
//   StorePromotionBanner     the promotion, when there is one (16.50)
//   StoreStoryPreview        the start of the store's story (16.51)
//   StoreWhatsAppHelp        "Need help choosing?", when WhatsApp works (16.52)
//
// Client Component: it shows the vendor's edited website when this browser
// has one (useStoreWebsite).

type StoreHomeViewProps = {
  store: StorefrontStore;
  /** The website the page was built with (websiteFor). */
  builtWebsite: StoreWebsite;
  /** Every category and product the store shows. The website says which
      of them the homepage features. */
  categories: StoreCategoryLink[];
  cards: StoreProductCard[];
};

export function StoreHomeView({
  store,
  builtWebsite,
  categories,
  cards,
}: StoreHomeViewProps) {
  const website = useStoreWebsite(builtWebsite);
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
      <StoreHero
        hero={website.hero}
        actionHref={destinationHref(store, website.hero.action.to)}
        secondaryActionHref={secondaryActionHref}
        layout={layoutStyle.heroLayout}
      />

      <StoreHighlights storeName={store.name} highlights={website.highlights} />

      <StoreFeaturedCategories
        categories={pickBySlug(categories, website.featuredCategorySlugs)}
        shopHref={shopHref}
      />

      <StoreFeaturedProducts
        cards={pickBySlug(cards, website.featuredProductSlugs)}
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
