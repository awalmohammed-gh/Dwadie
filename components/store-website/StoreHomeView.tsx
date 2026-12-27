"use client";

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
import { BoutiqueLookbook } from "@/components/store-website/boutique/BoutiqueLookbook";
import { BoutiqueStorySection } from "@/components/store-website/boutique/BoutiqueStorySection";
import { FreshBannerAndIntro } from "@/components/store-website/fresh/FreshBannerAndIntro";
import { FreshBenefits } from "@/components/store-website/fresh/FreshBenefits";
import { FreshCategoryGrid } from "@/components/store-website/fresh/FreshCategoryGrid";
import { FreshHero } from "@/components/store-website/fresh/FreshHero";
import {
  FreshPromoCollections,
  type ResolvedFreshShelf,
} from "@/components/store-website/fresh/FreshPromoCollections";
import { TechCategoryTiles } from "@/components/store-website/tech/TechCategoryTiles";
import { TechDeals } from "@/components/store-website/tech/TechDeals";
import { TechHero } from "@/components/store-website/tech/TechHero";
import { TechHighlights } from "@/components/store-website/tech/TechHighlights";
import {
  TechProductRows,
  type TechProductGroup,
} from "@/components/store-website/tech/TechProductRows";
import { TechPromoBanners } from "@/components/store-website/tech/TechPromoBanners";
import { TechStoreIntro } from "@/components/store-website/tech/TechStoreIntro";
import { techSectionsStyles } from "@/components/store-website/tech/techStyles";
import { useStoreWebsite } from "@/components/store-website/useStoreWebsite";
import { layoutStyleFor } from "@/lib/store-business-types";
import { pickBySlug } from "@/lib/store-catalog";
import {
  moreStoreProducts,
  promotionBanner,
  storeDeals,
  storeHeroBanners,
} from "@/lib/store-home";
import {
  destinationHref,
  storeAboutHref,
  storeDealsHref,
  storeShopHref,
} from "@/lib/store-website";
import { storeGreetingMessage } from "@/lib/storefront";
import type {
  StoreCategoryLink,
  StorefrontStore,
  StoreProductCard,
  StoreWebsite,
} from "@/lib/types";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

// A store's homepage sections (16.20, 17.10), in the store's template:
// Tech, Boutique, Fresh, Beauty or Artisan. All five read the same website
// content, products and categories, so a vendor can switch template without
// losing anything.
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
  // With none chosen, the store's own lists are shown.
  const pinnedCategories = pickBySlug(categories, website.featuredCategorySlugs);
  const categoriesToShow = pinnedCategories.length > 0 ? pinnedCategories : categories;

  const pinnedCards = pickBySlug(cards, website.featuredProductSlugs);
  const featuredCards = pinnedCards.length > 0 ? pinnedCards : cards.slice(0, 5);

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
    // The vendor's newest products come first. When none are named, the
    // products "Featured products" leaves out follow it instead.
    const newArrivals = pickBySlug(cards, website.newArrivalSlugs ?? []);
    const featuredGroup: TechProductGroup = {
      heading: "Featured products",
      headingId: "store-featured-heading",
      cards: featuredCards,
    };
    let productGroups: TechProductGroup[] = [
      { heading: "New arrivals", headingId: "store-new-heading", cards: newArrivals },
      featuredGroup,
    ];
    if (newArrivals.length === 0) {
      productGroups = [
        featuredGroup,
        {
          heading: "More to explore",
          headingId: "store-more-heading",
          cards: moreStoreProducts(cards, featuredCards),
        },
      ];
    }

    return (
      <div className={techSectionsStyles}>
        <TechHero
          hero={website.hero}
          actionHref={heroActionHref}
          secondaryActionHref={secondaryActionHref}
          sideBanners={storeHeroBanners(store, website, categoriesToShow)}
          hasOwnColour={website.brandColours?.primary !== undefined}
        />

        {showHighlights && (
          <TechHighlights storeName={store.name} highlights={website.highlights} />
        )}

        {showCategories && <TechCategoryTiles categories={categoriesToShow} />}

        {/* The deals belong to the vendor's "featured products" switch. */}
        {showFeaturedProducts && (
          <TechDeals
            deals={storeDeals(cards)}
            storeSlug={store.slug}
            dealsHref={storeDealsHref(store)}
          />
        )}

        {showPromotion && website.promotion !== undefined && (
          <TechPromoBanners
            first={promotionBanner(store, website.promotion)}
            second={
              website.secondPromotion !== undefined
                ? promotionBanner(store, website.secondPromotion)
                : undefined
            }
          />
        )}

        {showFeaturedProducts && (
          <TechProductRows
            groups={productGroups}
            storeSlug={store.slug}
            layoutStyle={layoutStyle}
            shopHref={shopHref}
          />
        )}

        <TechStoreIntro
          storeName={store.name}
          location={store.location}
          story={website.story}
          aboutHref={aboutHref}
          whatsAppHref={whatsAppHref}
          responseTime={website.contact.responseTime}
          showStory={showStory}
          showWhatsAppHelp={showWhatsAppHelp}
        />
      </div>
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

        {showHighlights && (
          <StoreHighlights
            storeName={store.name}
            highlights={website.highlights}
            variant="boutique"
          />
        )}

        {/* The products come before the collections (17.32). */}
        {showFeaturedProducts && (
          <BoutiqueLookbook
            cards={featuredCards}
            storeSlug={store.slug}
            shopHref={shopHref}
          />
        )}

        {showCategories && (
          <BoutiqueCollections
            categories={categoriesToShow}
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
          responseTime={website.contact.responseTime}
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
      cards: pickBySlug(cards, shelf.productSlugs),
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
