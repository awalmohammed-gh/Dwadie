import type { ReactNode } from "react";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { BeautyCategoryTiles } from "@/components/store-website/beauty/BeautyCategoryTiles";
import { BeautyConcerns } from "@/components/store-website/beauty/BeautyConcerns";
import { BeautyHighlights } from "@/components/store-website/beauty/BeautyHighlights";
import { BeautyOffers } from "@/components/store-website/beauty/BeautyOffers";
import { BeautyProductRow } from "@/components/store-website/beauty/BeautyProductRow";
import { BeautyRoutineBanner } from "@/components/store-website/beauty/BeautyRoutineBanner";
import { BeautySectionHeader } from "@/components/store-website/beauty/BeautySectionHeader";
import { BeautyStoryAndHelp } from "@/components/store-website/beauty/BeautyStoryAndHelp";
import {
  beautyContentSpacing,
  beautySectionsStyles,
} from "@/components/store-website/beauty/beautyStyles";
import { pickBySlug } from "@/lib/store-catalog";
import type { CategoryTiles } from "@/lib/store-kinds";
import { isPartOn, mostInProductRow, shownPromotion } from "@/lib/store-sections";
import { moreStoreProducts, storeDeals } from "@/lib/store-home";
import {
  destinationHref,
  storeAboutHref,
  storeConcernHref,
  storeDealsHref,
  storeShopHref,
} from "@/lib/store-website";
import type {
  StorefrontStore,
  StoreProductCard,
  StoreSectionHeadings,
  StoreWebsite,
} from "@/lib/types";

// The homepage of a Beauty store (17.35), in this order: the hero with the
// highlights under it, the categories, the offers, the new arrivals, the
// vendor's favourites, the promotion, a section for each kind of product, the
// concerns, then the story and help.
//
// Every part is left out when the vendor switched it off or it has nothing to
// show. The space between the parts is the same throughout.
//
// Used by StoreHomeView, a Client Component, which gives it the website.

type BeautyHomeProps = {
  /** The homepage's opening (StoreOpening). */
  opening: ReactNode;
  store: StorefrontStore;
  website: StoreWebsite;
  /** The sections' headings (sectionHeadings). */
  headings: Required<StoreSectionHeadings>;
  /** The categories chosen for the homepage, and where "View all" leads. */
  tiles: CategoryTiles;
  allCategoriesHref: string;
  /** The products chosen for the homepage. */
  newArrivals: StoreProductCard[];
  featuredCards: StoreProductCard[];
  /** Every product the store shows. */
  cards: StoreProductCard[];
  /** The sections of a store with several kinds of products, if it has them. */
  departments: ReactNode;
  whatsAppHref?: string;
};

// The first and last sections: 56px from what is around them, 80px from 1024px.
const pageSpacing = "py-14 lg:py-20";

export function BeautyHome({
  store,
  website,
  headings,
  tiles,
  allCategoriesHref,
  newArrivals,
  featuredCards,
  cards,
  departments,
  whatsAppHref,
  opening,
}: BeautyHomeProps) {
  const promotion = shownPromotion(website);
  const showNewArrivals = isPartOn(website, "newArrivals");

  // The vendor's newest products come first. When none are named, the
  // products their favourites leave out follow instead, unless each kind has a
  // section of its own.
  const showsMore = newArrivals.length === 0 && !departments;
  const moreCards = showsMore ? moreStoreProducts(cards, featuredCards) : [];

  const concerns = (website.promotionalCollections ?? []).map(({ id, title, productSlugs }) => ({
    id,
    title,
    href: storeConcernHref(store, id),
    cards: pickBySlug(cards, productSlugs),
  }));

  function renderRow(heading: string, id: string, rowCards: StoreProductCard[], areNew = false) {
    if (rowCards.length === 0) {
      return null;
    }
    return (
      <section aria-labelledby={id}>
        <StoreContainer>
          <BeautySectionHeader
            id={id}
            heading={heading}
            link={{ label: "Shop all", href: storeShopHref(store) }}
          />
          <BeautyProductRow
            label={heading}
            cards={rowCards.slice(0, mostInProductRow.beauty)}
            storeSlug={store.slug}
            areNew={areNew}
            askHref={cards.length === 1 ? whatsAppHref : undefined}
            className={beautyContentSpacing}
          />
        </StoreContainer>
      </section>
    );
  }

  return (
    <>
      {opening}
      {isPartOn(website, "highlights") && (
        <BeautyHighlights storeName={store.name} highlights={website.highlights} />
      )}

      <div className={`${beautySectionsStyles} ${pageSpacing}`}>
        {isPartOn(website, "categories") && (
          <BeautyCategoryTiles
            heading={headings.categories}
            categories={tiles.shown}
            allCount={tiles.allCount}
            allHref={allCategoriesHref}
          />
        )}

        {isPartOn(website, "deals") && (
          <BeautyOffers
            offers={storeDeals(cards)}
            heading={headings.deals}
            storeSlug={store.slug}
            offersHref={storeDealsHref(store)}
          />
        )}
        {showNewArrivals &&
          renderRow(headings.newArrivals, "beauty-new-heading", newArrivals, true)}
        {isPartOn(website, "featuredProducts") &&
          renderRow(headings.featuredProducts, "beauty-favourites-heading", featuredCards)}

        {promotion !== undefined && (
          <BeautyRoutineBanner
            promotion={promotion}
            actionHref={destinationHref(store, promotion.action.to)}
          />
        )}

        {departments}

        {isPartOn(website, "promotionalCollections") && (
          <BeautyConcerns heading={headings.groups} concerns={concerns} />
        )}
        {showNewArrivals && renderRow("More to explore", "beauty-more-heading", moreCards)}
      </div>

      <BeautyStoryAndHelp
        story={website.story}
        aboutHref={storeAboutHref(store)}
        whatsAppHref={whatsAppHref}
        responseTime={website.contact.responseTime}
        showStory={isPartOn(website, "story")}
        showWhatsAppHelp={isPartOn(website, "whatsappHelp")}
      />
    </>
  );
}
