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
import { beautyWords } from "@/components/store-website/beauty/beautyWords";
import { pickBySlug } from "@/lib/store-catalog";
import type { CategoryTiles } from "@/lib/store-kinds";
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
const mostInRow = 4;

export function BeautyHome({
  store,
  website,
  tiles,
  allCategoriesHref,
  newArrivals,
  featuredCards,
  cards,
  departments,
  whatsAppHref,
  opening,
}: BeautyHomeProps) {
  const { promotion, sectionVisibility: visibility } = website;
  const words = beautyWords(website.businessType);
  const showProducts = visibility?.featuredProducts !== false;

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
            cards={rowCards.slice(0, mostInRow)}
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
      {visibility?.highlights !== false && (
        <BeautyHighlights storeName={store.name} highlights={website.highlights} />
      )}

      <div className={`${beautySectionsStyles} ${pageSpacing}`}>
        {visibility?.categories !== false && (
          <BeautyCategoryTiles
            categories={tiles.shown}
            allCount={tiles.allCount}
            allHref={allCategoriesHref}
          />
        )}

        {/* The offers belong to the vendor's "featured products" switch. */}
        {showProducts && (
          <BeautyOffers
            offers={storeDeals(cards)}
            heading={words.offers}
            storeSlug={store.slug}
            offersHref={storeDealsHref(store)}
          />
        )}
        {showProducts && renderRow("New arrivals", "beauty-new-heading", newArrivals, true)}
        {showProducts && renderRow("Our favourites", "beauty-favourites-heading", featuredCards)}

        {visibility?.promotion !== false && promotion !== undefined && (
          <BeautyRoutineBanner
            promotion={promotion}
            actionHref={destinationHref(store, promotion.action.to)}
          />
        )}

        {departments}

        {visibility?.promotionalCollections !== false && (
          <BeautyConcerns heading={words.concerns} concerns={concerns} />
        )}
        {showProducts && renderRow("More to explore", "beauty-more-heading", moreCards)}
      </div>

      <BeautyStoryAndHelp
        story={website.story}
        aboutHref={storeAboutHref(store)}
        whatsAppHref={whatsAppHref}
        responseTime={website.contact.responseTime}
        showStory={visibility?.story !== false}
        showWhatsAppHelp={visibility?.whatsappHelp !== false}
      />
    </>
  );
}
