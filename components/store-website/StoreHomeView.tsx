"use client";

import { StoreFeaturedCategories } from "@/components/store-website/StoreFeaturedCategories";
import { StoreFeaturedProducts } from "@/components/store-website/StoreFeaturedProducts";
import { StoreOpening } from "@/components/store-website/StoreOpening";
import { StoreKindSections } from "@/components/store-website/StoreKindSections";
import { StoreHighlights } from "@/components/store-website/StoreHighlights";
import { StorePromotionBanner } from "@/components/store-website/StorePromotionBanner";
import { StoreStoryPreview } from "@/components/store-website/StoreStoryPreview";
import { StoreWhatsAppHelp } from "@/components/store-website/StoreWhatsAppHelp";
import { BeautyHome } from "@/components/store-website/beauty/BeautyHome";
import { BoutiqueBanners } from "@/components/store-website/boutique/BoutiqueBanners";
import { BoutiqueCategoryTiles } from "@/components/store-website/boutique/BoutiqueCategoryTiles";
import { BoutiqueHighlights } from "@/components/store-website/boutique/BoutiqueHighlights";
import { BoutiqueOffers } from "@/components/store-website/boutique/BoutiqueOffers";
import { BoutiqueProductRow } from "@/components/store-website/boutique/BoutiqueProductRow";
import { BoutiqueStorySection } from "@/components/store-website/boutique/BoutiqueStorySection";
import { FragranceHome } from "@/components/store-website/fragrance/FragranceHome";
import { FreshBannerAndIntro } from "@/components/store-website/fresh/FreshBannerAndIntro";
import { FreshBenefits } from "@/components/store-website/fresh/FreshBenefits";
import { FreshCategoryGrid } from "@/components/store-website/fresh/FreshCategoryGrid";
import {
  FreshPromoCollections,
  type ResolvedFreshShelf,
} from "@/components/store-website/fresh/FreshPromoCollections";
import { freshWords } from "@/components/store-website/fresh/freshWords";
import { TechCategoryTiles } from "@/components/store-website/tech/TechCategoryTiles";
import { TechDeals } from "@/components/store-website/tech/TechDeals";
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
  showcaseProducts,
  storeDeals,
  storeHeroBanners,
} from "@/lib/store-home";
import {
  cardsInTurns,
  categoriesInTurns,
  categoryTiles,
  filledCategoryRow,
  kindSections,
} from "@/lib/store-kinds";
import {
  isPartOn,
  mostCategoryTiles,
  sectionHeadings,
  shownPromotion,
  shownSecondPromotion,
} from "@/lib/store-sections";
import {
  destinationHref,
  storeAboutHref,
  storeCollectionsHref,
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
// Tech, Boutique, Fresh, Beauty, Fragrance or Artisan. All six read the same website
// content, products and categories, so a vendor can switch template without
// losing anything.
//
// A store that sells several kinds of products also has a section for each of
// them (StoreKindSections, 17.38).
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
  const headings = sectionHeadings(store, website, categories);

  const heroActionHref = destinationHref(store, website.hero.action.to);
  const secondaryActionHref =
    website.hero.secondaryAction !== undefined
      ? destinationHref(store, website.hero.secondaryAction.to)
      : undefined;

  const promotion = shownPromotion(website);
  const secondPromotion = shownSecondPromotion(website);
  const promotionHref = promotion && destinationHref(store, promotion.action.to);

  const whatsAppHref = buildWhatsAppUrl(
    store.whatsAppNumber,
    storeGreetingMessage(store),
  );

  // Only display categories and products actually owned and published by this vendor.
  // With none chosen, the store's own lists are shown, with something of each
  // kind it sells.
  const pinnedCategories = pickBySlug(categories, website.featuredCategorySlugs);
  const categoriesToShow = pinnedCategories.length > 0 ? pinnedCategories : categoriesInTurns(store, categories);
  const tiles = categoryTiles(
    categoriesToShow,
    categories,
    mostCategoryTiles[website.templateId],
  );
  // The tiles' "View all": every category when some are left out, or else the
  // shop.
  const allCategoriesHref =
    tiles.allCount === undefined ? shopHref : storeCollectionsHref(store);

  const pinnedCards = pickBySlug(cards, website.featuredProductSlugs);
  const featuredCards =
    pinnedCards.length > 0 ? pinnedCards : cardsInTurns(store, categories, cards).slice(0, 5);
  const newArrivals = pickBySlug(cards, website.newArrivalSlugs ?? []);

  const showHighlights = isPartOn(website, "highlights");
  // One category is the same as the whole shop, so it isn't shown (17.37).
  const showCategories = isPartOn(website, "categories") && categories.length > 1;
  const showNewArrivals = isPartOn(website, "newArrivals");
  const showFeaturedProducts = isPartOn(website, "featuredProducts");
  const showStory = isPartOn(website, "story");
  const showWhatsAppHelp = isPartOn(website, "whatsappHelp");

  const sectionsByKind = isPartOn(website, "kinds")
    ? kindSections(store, categories, cards, [...newArrivals, ...featuredCards])
    : [];
  const departments = sectionsByKind.length > 0 && (
    <StoreKindSections
      sections={sectionsByKind}
      storeSlug={store.slug}
      templateId={website.templateId}
      layoutStyle={layoutStyle}
      whatsAppHref={whatsAppHref}
    />
  );

  // Every template opens with the design the vendor chose (17.36).
  const opening = (
    <StoreOpening
      templateId={website.templateId}
      businessType={website.businessType}
      heroStyle={website.heroStyle}
      hero={website.hero}
      actionHref={heroActionHref}
      secondaryActionHref={secondaryActionHref}
      sideBanners={storeHeroBanners(store, website, categoriesToShow)}
      products={showcaseProducts(featuredCards, cards)}
      hasOwnColour={website.brandColours?.primary !== undefined}
    />
  );

  // ── Template 1: Tech ─────────────────────────────────────────
  if (website.templateId === "tech") {
    // The vendor's newest products come first. When none are named, the
    // products "Featured products" leaves out follow it instead, unless each
    // kind has a section of its own.
    const productGroups: TechProductGroup[] = [];
    if (showNewArrivals) {
      productGroups.push({
        heading: headings.newArrivals,
        headingId: "store-new-heading",
        cards: newArrivals,
      });
    }
    if (showFeaturedProducts) {
      productGroups.push({
        heading: headings.featuredProducts,
        headingId: "store-featured-heading",
        cards: featuredCards,
      });
    }
    if (showNewArrivals && newArrivals.length === 0 && sectionsByKind.length === 0) {
      productGroups.push({
        heading: "More to explore",
        headingId: "store-more-heading",
        cards: moreStoreProducts(cards, featuredCards),
      });
    }

    return (
      <>
        {opening}
        <div className={techSectionsStyles}>
          {showHighlights && (
            <TechHighlights storeName={store.name} highlights={website.highlights} />
          )}

          {showCategories && (
            <TechCategoryTiles
              heading={website.sectionHeadings?.categories}
              categories={tiles.shown}
              allCount={tiles.allCount}
              allHref={allCategoriesHref}
            />
          )}

          {isPartOn(website, "deals") && (
            <TechDeals
              heading={headings.deals}
              deals={storeDeals(cards)}
              storeSlug={store.slug}
              dealsHref={storeDealsHref(store)}
            />
          )}

          {promotion !== undefined && (
            <TechPromoBanners
              first={promotionBanner(store, promotion)}
              second={secondPromotion && promotionBanner(store, secondPromotion)}
            />
          )}

          <TechProductRows
            groups={productGroups}
            storeSlug={store.slug}
            layoutStyle={layoutStyle}
            shopHref={shopHref}
          />

          {departments}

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
      </>
    );
  }

  // ── Template 2: Boutique ─────────────────────────────────────
  if (website.templateId === "boutique") {
    return (
      <>
        {opening}

        {showHighlights && (
          <BoutiqueHighlights storeName={store.name} highlights={website.highlights} />
        )}

        {/* The strip and the opening touch; the sections have some air. */}
        <div className="pt-3 lg:pt-4">
          {showCategories && (
            <BoutiqueCategoryTiles
              heading={headings.categories}
              categories={filledCategoryRow(categoriesToShow, categories).slice(
                0,
                mostCategoryTiles.boutique,
              )}
              allHref={storeCollectionsHref(store)}
            />
          )}

          {showNewArrivals && (
            <BoutiqueProductRow
              heading={headings.newArrivals}
              headingId="store-new-heading"
              cards={newArrivals}
              storeSlug={store.slug}
              linkLabel="View all products"
              linkHref={shopHref}
            />
          )}

          {isPartOn(website, "deals") && (
            <BoutiqueOffers
              heading={headings.deals}
              offers={storeDeals(cards)}
              storeSlug={store.slug}
              offersHref={storeDealsHref(store)}
            />
          )}

          <BoutiqueBanners
            store={store}
            promotions={[promotion, secondPromotion].filter((banner) => banner !== undefined)}
          />

          {showFeaturedProducts && (
            <BoutiqueProductRow
              heading={headings.featuredProducts}
              headingId="store-featured-heading"
              cards={featuredCards}
              storeSlug={store.slug}
              linkLabel="Shop all"
              linkHref={shopHref}
              whatsAppHref={whatsAppHref}
            />
          )}

          {departments}
        </div>

        <BoutiqueStorySection
          storeName={store.name}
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
    const words = freshWords(categories);
    const resolvedShelves: ResolvedFreshShelf[] = (
      website.promotionalCollections ?? []
    ).map((shelf) => ({
      id: shelf.id,
      title: shelf.title,
      cards: pickBySlug(cards, shelf.productSlugs),
    }));

    return (
      <>
        {opening}

        {showHighlights && (
          <FreshBenefits
            storeName={store.name}
            benefits={website.highlights}
          />
        )}

        {showCategories && (
          <FreshCategoryGrid
            heading={headings.categories}
            categories={tiles.shown}
            allCount={tiles.allCount}
            allHref={allCategoriesHref}
            allLabel={tiles.allCount === undefined ? words.shopAll : "All categories"}
          />
        )}

        {showFeaturedProducts && (
          <StoreFeaturedProducts
            heading={headings.featuredProducts}
            cards={featuredCards}
            storeSlug={store.slug}
            layoutStyle={layoutStyle}
            templateId="fresh"
            shopHref={shopHref}
            whatsAppHref={whatsAppHref}
          />
        )}

        {isPartOn(website, "promotionalCollections") && (
          <FreshPromoCollections
            shelves={resolvedShelves}
            storeSlug={store.slug}
            layoutStyle={layoutStyle}
            shopHref={shopHref}
          />
        )}

        {departments}

        <FreshBannerAndIntro
          valuesHeading={words.values}
          orderWords={words.order}
          storeName={store.name}
          promotion={promotion}
          promotionHref={promotionHref}
          story={website.story}
          aboutHref={aboutHref}
          whatsAppHref={whatsAppHref}
          showPromotion={promotion !== undefined}
          showStory={showStory}
          showWhatsAppHelp={showWhatsAppHelp}
        />
      </>
    );
  }

  // ── Template 4: Beauty ───────────────────────────────────────
  if (website.templateId === "beauty") {
    return (
      <BeautyHome
        store={store}
        website={website}
        headings={headings}
        tiles={tiles}
        allCategoriesHref={allCategoriesHref}
        newArrivals={newArrivals}
        featuredCards={featuredCards}
        cards={cards}
        departments={departments}
        whatsAppHref={whatsAppHref}
        opening={opening}
      />
    );
  }

  // ── Template 5: Fragrance ────────────────────────────────────
  if (website.templateId === "fragrance") {
    return (
      <FragranceHome
        opening={opening}
        store={store}
        website={website}
        headings={headings}
        showCategories={showCategories}
        tiles={tiles}
        allCategoriesHref={allCategoriesHref}
        newArrivals={newArrivals}
        featuredCards={featuredCards}
        cards={cards}
        departments={departments}
        whatsAppHref={whatsAppHref}
      />
    );
  }

  // ── Template 6: Artisan (existing craft design) ──────────────
  return (
    <>
      {opening}

      {showHighlights && (
        <StoreHighlights
          storeName={store.name}
          highlights={website.highlights}
        />
      )}

      {showCategories && (
        <StoreFeaturedCategories
          heading={headings.categories}
          categories={tiles.shown}
          allCount={tiles.allCount}
          allHref={allCategoriesHref}
        />
      )}

      {showFeaturedProducts && (
        <StoreFeaturedProducts
          heading={headings.featuredProducts}
          cards={featuredCards}
          storeSlug={store.slug}
          layoutStyle={layoutStyle}
          templateId="artisan"
          shopHref={shopHref}
          whatsAppHref={whatsAppHref}
        />
      )}

      {departments}

      {promotion !== undefined && promotionHref !== undefined && (
        <StorePromotionBanner promotion={promotion} actionHref={promotionHref} />
      )}

      {showStory && (
        <StoreStoryPreview story={website.story} aboutHref={aboutHref} />
      )}

      {showWhatsAppHelp && <StoreWhatsAppHelp whatsAppHref={whatsAppHref} />}
    </>
  );
}
