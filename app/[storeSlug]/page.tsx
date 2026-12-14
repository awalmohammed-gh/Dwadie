import { notFound } from "next/navigation";
import { StoreFeaturedCategories } from "@/components/store-website/StoreFeaturedCategories";
import { StoreFeaturedProducts } from "@/components/store-website/StoreFeaturedProducts";
import { StoreHero } from "@/components/store-website/StoreHero";
import { StoreHighlights } from "@/components/store-website/StoreHighlights";
import { StorePromotionBanner } from "@/components/store-website/StorePromotionBanner";
import { StoreStoryPreview } from "@/components/store-website/StoreStoryPreview";
import { layoutStyleFor } from "@/lib/store-business-types";
import { cardsForSlugs, categoryLinksForSlugs } from "@/lib/store-catalog";
import {
  destinationHref,
  storeAboutHref,
  storeShopHref,
  websiteFor,
} from "@/lib/store-website";
import { findStorefront, sampleStorefronts } from "@/lib/storefront";

// A store's homepage, for example /amasfashion (16.20, VS2): the store's
// marketing page, inside the website's frame (the layout). The product
// list that used to be here is now the shop (/amasfashion/shop, 16.22).
//
//   StoreHero                heading, sentence, button, photo (16.14)
//   StoreHighlights          reasons to buy (16.16)
//   StoreFeaturedCategories  the chosen categories (16.17)
//   StoreFeaturedProducts    the chosen products (16.18)
//   StorePromotionBanner     the promotion, when there is one (16.15)
//   StoreStoryPreview        the start of the store's story (16.19)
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

  return (
    <>
      <StoreHero
        hero={website.hero}
        actionHref={destinationHref(store, website.hero.action.to)}
        layout={layoutStyle.heroLayout}
      />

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
    </>
  );
}
