import { notFound } from "next/navigation";
import { StoreFeaturedCategories } from "@/components/store-website/StoreFeaturedCategories";
import { StoreFeaturedProducts } from "@/components/store-website/StoreFeaturedProducts";
import { StoreHero } from "@/components/store-website/StoreHero";
import { StoreHighlights } from "@/components/store-website/StoreHighlights";
import { StorePromotionBanner } from "@/components/store-website/StorePromotionBanner";
import { StoreStoryPreview } from "@/components/store-website/StoreStoryPreview";
import { StoreWhatsAppHelp } from "@/components/store-website/StoreWhatsAppHelp";
import { BeautyCollections } from "@/components/store-website/beauty/BeautyCollections";
import { BeautyHero } from "@/components/store-website/beauty/BeautyHero";
import { BeautyHighlights } from "@/components/store-website/beauty/BeautyHighlights";
import { BeautyRoutineBanner } from "@/components/store-website/beauty/BeautyRoutineBanner";
import { BeautyStoryAndConsult } from "@/components/store-website/beauty/BeautyStoryAndConsult";
import { BoutiqueCampaignBanner } from "@/components/store-website/boutique/BoutiqueCampaignBanner";
import { BoutiqueCollections } from "@/components/store-website/boutique/BoutiqueCollections";
import { BoutiqueHero } from "@/components/store-website/boutique/BoutiqueHero";
import { BoutiqueStorySection } from "@/components/store-website/boutique/BoutiqueStorySection";
import { FreshBannerAndIntro } from "@/components/store-website/fresh/FreshBannerAndIntro";
import { FreshBenefits } from "@/components/store-website/fresh/FreshBenefits";
import { FreshCategoryGrid } from "@/components/store-website/fresh/FreshCategoryGrid";
import { FreshHero } from "@/components/store-website/fresh/FreshHero";
import {
  FreshPromoCollections,
  type ResolvedFreshShelf,
} from "@/components/store-website/fresh/FreshPromoCollections";
import { TechBrandIntro } from "@/components/store-website/tech/TechBrandIntro";
import { TechCategoryGrid } from "@/components/store-website/tech/TechCategoryGrid";
import { TechHero } from "@/components/store-website/tech/TechHero";
import { TechPromoBanner } from "@/components/store-website/tech/TechPromoBanner";
import { layoutStyleFor } from "@/lib/store-business-types";
import {
  cardsForSlugs,
  categoryLinksForSlugs,
  storeCategoryLinks,
  storeProductCards,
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

// A vendor's marketing homepage, e.g. /kojosgadgets, /amasfashion,
// /kofissnacks, /abenasnaturals or /bolgaweavers.
//
// Dispatches the homepage sections to the vendor's active website template
// (Tech, Boutique, Fresh, Beauty or Artisan) while reading the single
// shared source of products, categories, prices and WhatsApp contact data.
//
// Server Component: builds cards and links on the server.

export function generateStaticParams() {
  return sampleStorefronts.map((store) => ({ storeSlug: store.slug }));
}

export default async function StoreHomePage({
  params,
}: PageProps<"/[storeSlug]">) {
  const { storeSlug } = await params;
  const store = findStorefront(storeSlug);

  if (store === undefined) {
    notFound();
  }

  const website = websiteFor(store);
  const layoutStyle = layoutStyleFor(website.businessType);
  const shopHref = storeShopHref(store);
  const aboutHref = storeAboutHref(store);
  const visibility = website.sectionVisibility;

  const heroActionHref = destinationHref(store, website.hero.action.to);
  const secondaryActionHref =
    website.hero.secondaryAction !== undefined
      ? destinationHref(store, website.hero.secondaryAction.to)
      : undefined;

  const promotionHref =
    website.promotion !== undefined
      ? destinationHref(store, website.promotion.action.to)
      : undefined;

  const whatsAppHref = buildWhatsAppUrl(
    store.whatsAppNumber,
    storeGreetingMessage(store),
  );

  // Only display categories and products actually owned and published by this vendor.
  const pinnedCategories = categoryLinksForSlugs(
    store,
    website.featuredCategorySlugs,
  );
  const categoriesToShow =
    pinnedCategories.length > 0 ? pinnedCategories : storeCategoryLinks(store);

  const pinnedCards = cardsForSlugs(store, website.featuredProductSlugs);
  const featuredCards =
    pinnedCards.length > 0 ? pinnedCards : storeProductCards(store).slice(0, 5);

  const showHighlights = visibility?.highlights !== false;
  const showCategories = visibility?.categories !== false;
  const showFeaturedProducts = visibility?.featuredProducts !== false;
  const showPromoCollections = visibility?.promotionalCollections !== false;
  const showPromotion =
    visibility?.promotion !== false &&
    website.promotion !== undefined &&
    promotionHref !== undefined;
  const showStory = visibility?.story !== false;
  const showWhatsAppHelp = visibility?.whatsappHelp !== false;

  // ── Template 1: Tech ─────────────────────────────────────────
  if (website.templateId === "tech") {
    return (
      <>
        <TechHero
          hero={website.hero}
          actionHref={heroActionHref}
          secondaryActionHref={secondaryActionHref}
        />

        {showHighlights && (
          <StoreHighlights
            storeName={store.name}
            highlights={website.highlights}
            variant="tech"
          />
        )}

        {showCategories && (
          <TechCategoryGrid categories={categoriesToShow} shopHref={shopHref} />
        )}

        {showFeaturedProducts && (
          <StoreFeaturedProducts
            cards={featuredCards}
            storeSlug={store.slug}
            layoutStyle={layoutStyle}
            templateId="tech"
            shopHref={shopHref}
          />
        )}

        {showPromotion &&
          website.promotion !== undefined &&
          promotionHref !== undefined && (
            <TechPromoBanner
              promotion={website.promotion}
              actionHref={promotionHref}
            />
          )}

        <TechBrandIntro
          story={website.story}
          aboutHref={aboutHref}
          whatsAppHref={whatsAppHref}
          showStory={showStory}
          showWhatsAppHelp={showWhatsAppHelp}
        />
      </>
    );
  }

  // ── Template 2: Boutique ─────────────────────────────────────
  if (website.templateId === "boutique") {
    return (
      <>
        <BoutiqueHero
          hero={website.hero}
          actionHref={heroActionHref}
          secondaryActionHref={secondaryActionHref}
        />

        {showCategories && (
          <BoutiqueCollections
            categories={categoriesToShow}
            shopHref={shopHref}
          />
        )}

        {showFeaturedProducts && (
          <StoreFeaturedProducts
            cards={featuredCards}
            storeSlug={store.slug}
            layoutStyle={layoutStyle}
            templateId="boutique"
            shopHref={shopHref}
          />
        )}

        {showPromotion &&
          website.promotion !== undefined &&
          promotionHref !== undefined && (
            <BoutiqueCampaignBanner
              promotion={website.promotion}
              actionHref={promotionHref}
            />
          )}

        <BoutiqueStorySection
          story={website.story}
          aboutHref={aboutHref}
          whatsAppHref={whatsAppHref}
          showStory={showStory}
          showWhatsAppHelp={showWhatsAppHelp}
        />
      </>
    );
  }

  // ── Template 3: Fresh ────────────────────────────────────────
  if (website.templateId === "fresh") {
    const resolvedShelves: ResolvedFreshShelf[] = (
      website.promotionalCollections ?? []
    ).map((shelf) => ({
      id: shelf.id,
      title: shelf.title,
      cards: cardsForSlugs(store, shelf.productSlugs),
    }));

    return (
      <>
        <FreshHero
          hero={website.hero}
          actionHref={heroActionHref}
          secondaryActionHref={secondaryActionHref}
        />

        {showHighlights && (
          <FreshBenefits
            storeName={store.name}
            benefits={website.highlights}
          />
        )}

        {showCategories && (
          <FreshCategoryGrid
            categories={categoriesToShow}
            shopHref={shopHref}
          />
        )}

        {showFeaturedProducts && (
          <StoreFeaturedProducts
            cards={featuredCards}
            storeSlug={store.slug}
            layoutStyle={layoutStyle}
            templateId="fresh"
            shopHref={shopHref}
          />
        )}

        {showPromoCollections && resolvedShelves.length > 0 && (
          <FreshPromoCollections
            shelves={resolvedShelves}
            storeSlug={store.slug}
            layoutStyle={layoutStyle}
            shopHref={shopHref}
          />
        )}

        <FreshBannerAndIntro
          storeName={store.name}
          promotion={website.promotion}
          promotionHref={promotionHref}
          story={website.story}
          aboutHref={aboutHref}
          whatsAppHref={whatsAppHref}
          showPromotion={showPromotion}
          showStory={showStory}
          showWhatsAppHelp={showWhatsAppHelp}
        />
      </>
    );
  }

  // ── Template 4: Beauty ───────────────────────────────────────
  if (website.templateId === "beauty") {
    return (
      <>
        <BeautyHero
          hero={website.hero}
          actionHref={heroActionHref}
          secondaryActionHref={secondaryActionHref}
        />

        {showHighlights && (
          <BeautyHighlights
            storeName={store.name}
            highlights={website.highlights}
          />
        )}

        {showCategories && (
          <BeautyCollections
            categories={categoriesToShow}
            shopHref={shopHref}
          />
        )}

        {showFeaturedProducts && (
          <StoreFeaturedProducts
            cards={featuredCards}
            storeSlug={store.slug}
            layoutStyle={layoutStyle}
            templateId="beauty"
            shopHref={shopHref}
          />
        )}

        {showPromotion &&
          website.promotion !== undefined &&
          promotionHref !== undefined && (
            <BeautyRoutineBanner
              promotion={website.promotion}
              actionHref={promotionHref}
            />
          )}

        <BeautyStoryAndConsult
          story={website.story}
          aboutHref={aboutHref}
          whatsAppHref={whatsAppHref}
          showStory={showStory}
          showWhatsAppHelp={showWhatsAppHelp}
        />
      </>
    );
  }

  // ── Template 5: Artisan (existing craft design) ──────────────
  return (
    <>
      <StoreHero
        hero={website.hero}
        actionHref={heroActionHref}
        secondaryActionHref={secondaryActionHref}
        layout={layoutStyle.heroLayout}
      />

      {showHighlights && (
        <StoreHighlights
          storeName={store.name}
          highlights={website.highlights}
        />
      )}

      {showCategories && (
        <StoreFeaturedCategories
          categories={categoriesToShow}
          shopHref={shopHref}
        />
      )}

      {showFeaturedProducts && (
        <StoreFeaturedProducts
          cards={featuredCards}
          storeSlug={store.slug}
          layoutStyle={layoutStyle}
          templateId="artisan"
          shopHref={shopHref}
        />
      )}

      {showPromotion &&
        website.promotion !== undefined &&
        promotionHref !== undefined && (
          <StorePromotionBanner
            promotion={website.promotion}
            actionHref={promotionHref}
          />
        )}

      {showStory && (
        <StoreStoryPreview story={website.story} aboutHref={aboutHref} />
      )}

      {showWhatsAppHelp && <StoreWhatsAppHelp whatsAppHref={whatsAppHref} />}
    </>
  );
}
