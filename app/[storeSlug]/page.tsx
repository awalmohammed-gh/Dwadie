import { notFound } from "next/navigation";
import { StoreFeaturedCategories } from "@/components/store-website/StoreFeaturedCategories";
import { StoreFeaturedProducts } from "@/components/store-website/StoreFeaturedProducts";
import { StoreHero } from "@/components/store-website/StoreHero";
import { StoreHighlights } from "@/components/store-website/StoreHighlights";
import { StorePromotionBanner } from "@/components/store-website/StorePromotionBanner";
import { StoreStoryPreview } from "@/components/store-website/StoreStoryPreview";
import { StoreWhatsAppHelp } from "@/components/store-website/StoreWhatsAppHelp";
import { TechBrandIntro } from "@/components/store-website/tech/TechBrandIntro";
import { TechCategoryGrid } from "@/components/store-website/tech/TechCategoryGrid";
import { TechHero } from "@/components/store-website/tech/TechHero";
import { TechPromoBanner } from "@/components/store-website/tech/TechPromoBanner";
import { layoutStyleFor } from "@/lib/store-business-types";
import {
  cardsForSlugs,
  categoryLinksForSlugs,
  storeCategoryLinks,
} from "@/lib/store-catalog";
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

  // Resolve the vendor's pinned categories, falling back to all active
  // populated categories belonging to this vendor.
  const pinnedCategories = categoryLinksForSlugs(store, website.featuredCategorySlugs);
  const categoriesToShow =
    pinnedCategories.length > 0 ? pinnedCategories : storeCategoryLinks(store);
  const visibility = website.sectionVisibility;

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

      {visibility?.highlights !== false && (
        <StoreHighlights
          storeName={store.name}
          highlights={website.highlights}
          variant={website.templateId === "tech" ? "tech" : "default"}
        />
      )}

      {visibility?.categories !== false &&
        (website.templateId === "tech" ? (
          <TechCategoryGrid categories={categoriesToShow} shopHref={shopHref} />
        ) : (
          <StoreFeaturedCategories
            categories={categoriesToShow}
            shopHref={shopHref}
          />
        ))}

      {visibility?.featuredProducts !== false && (
        <StoreFeaturedProducts
          cards={cardsForSlugs(store, website.featuredProductSlugs)}
          storeSlug={store.slug}
          layoutStyle={layoutStyle}
          templateId={website.templateId}
          shopHref={shopHref}
        />
      )}

      {visibility?.promotion !== false &&
        website.promotion !== undefined &&
        (website.templateId === "tech" ? (
          <TechPromoBanner
            promotion={website.promotion}
            actionHref={destinationHref(store, website.promotion.action.to)}
          />
        ) : (
          <StorePromotionBanner
            promotion={website.promotion}
            actionHref={destinationHref(store, website.promotion.action.to)}
          />
        ))}

      {website.templateId === "tech" ? (
        <TechBrandIntro
          story={website.story}
          aboutHref={storeAboutHref(store)}
          whatsAppHref={whatsAppHref}
          showStory={visibility?.story !== false}
          showWhatsAppHelp={visibility?.whatsappHelp !== false}
        />
      ) : (
        <>
          {visibility?.story !== false && (
            <StoreStoryPreview
              story={website.story}
              aboutHref={storeAboutHref(store)}
            />
          )}

          {visibility?.whatsappHelp !== false && (
            <StoreWhatsAppHelp whatsAppHref={whatsAppHref} />
          )}
        </>
      )}
    </>
  );
}
