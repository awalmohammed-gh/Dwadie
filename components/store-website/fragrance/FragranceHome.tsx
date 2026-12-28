import type { ReactNode } from "react";
import { FragranceBanners } from "@/components/store-website/fragrance/FragranceBanners";
import { FragranceHighlights } from "@/components/store-website/fragrance/FragranceHighlights";
import { FragranceIntroAndHelp } from "@/components/store-website/fragrance/FragranceIntroAndHelp";
import { FragranceShelf } from "@/components/store-website/fragrance/FragranceShelf";
import {
  fragranceLastSpacing,
  fragranceSectionSpacing,
} from "@/components/store-website/fragrance/fragranceStyles";
import { FragranceTiles } from "@/components/store-website/fragrance/FragranceTiles";
import { fragranceWords, scentFamilies } from "@/lib/fragrance";
import { pickBySlug } from "@/lib/store-catalog";
import { moreStoreProducts, promotionBanner, storeDeals } from "@/lib/store-home";
import type { CategoryTiles } from "@/lib/store-kinds";
import { isPartOn, shownPromotion, shownSecondPromotion } from "@/lib/store-sections";
import {
  storeAboutHref,
  storeDealsHref,
  storeScentHref,
  storeShopHref,
} from "@/lib/store-website";
import type {
  StorefrontStore,
  StoreProductCard,
  StoreSectionHeadings,
  StoreWebsite,
} from "@/lib/types";

// The homepage of a Fragrance store, to the owner's design, in this order: the
// opening with the highlights under it, the collections, the offers on the
// store's dark colour, the bestsellers, the promotions, the scents, the new
// arrivals, then the store and help on one strip.
//
// Every part is left out when the vendor switched it off or it has nothing to
// show, so a store that sells no perfume has no "Shop by scent".
//
// Used by StoreHomeView, a Client Component, which gives it the website.

type FragranceHomeProps = {
  /** The homepage's opening (StoreOpening). */
  opening: ReactNode;
  store: StorefrontStore;
  website: StoreWebsite;
  /** The sections' headings (sectionHeadings). */
  headings: Required<StoreSectionHeadings>;
  showCategories: boolean;
  /** The categories chosen for the homepage, and where "All" leads. */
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

const mostScents = 4;
const fewestScents = 2;

export function FragranceHome({
  opening,
  store,
  website,
  headings,
  showCategories,
  tiles,
  allCategoriesHref,
  newArrivals,
  featuredCards,
  cards,
  departments,
  whatsAppHref,
}: FragranceHomeProps) {
  const promotion = shownPromotion(website);
  const secondPromotion = shownSecondPromotion(website);
  const words = fragranceWords(store);
  const shopHref = storeShopHref(store);

  const scents = scentFamilies(cards).slice(0, mostScents);
  const showScents = isPartOn(website, "categories") && scents.length >= fewestScents;
  const scentTiles = scents.map(({ name, imageSrc }) => ({
    name,
    imageSrc,
    href: storeScentHref(store, name),
  }));

  const allCategories = {
    label: `All categories (${tiles.allCount})`,
    href: allCategoriesHref,
  };

  // With no new products named, the ones the bestsellers leave out follow
  // instead, unless each kind of product has a section of its own.
  const hasNewArrivals = newArrivals.length > 0;
  const moreCards = departments ? [] : moreStoreProducts(cards, featuredCards);

  return (
    <>
      {opening}
      {isPartOn(website, "highlights") && (
        <FragranceHighlights storeName={store.name} highlights={website.highlights} />
      )}

      <div className={fragranceLastSpacing}>
        {showCategories && (
          <FragranceTiles
            id="collections"
            heading={headings.categories}
            tiles={tiles.shown}
            look="name on photo"
            allLink={tiles.allCount === undefined ? undefined : allCategories}
          />
        )}

        {isPartOn(website, "deals") && (
          <FragranceShelf
            id="offers"
            heading={headings.deals}
            cards={storeDeals(cards)}
            storeSlug={store.slug}
            allHref={storeDealsHref(store)}
            look="dark"
          />
        )}
        {isPartOn(website, "featuredProducts") && (
          <FragranceShelf
            id="bestsellers"
            heading={headings.featuredProducts}
            cards={featuredCards}
            storeSlug={store.slug}
            allHref={shopHref}
            askHref={cards.length === 1 ? whatsAppHref : undefined}
          />
        )}

        {promotion !== undefined && (
          <FragranceBanners
            first={promotionBanner(store, promotion)}
            second={secondPromotion && promotionBanner(store, secondPromotion)}
          />
        )}

        {departments && <div className={fragranceSectionSpacing}>{departments}</div>}

        {showScents && (
          <FragranceTiles
            id="shop-by-scent"
            heading="Shop by scent"
            tiles={scentTiles}
            look="name under photo"
          />
        )}

        {/* "group-" keeps a group's address apart from the sections' own. */}
        {isPartOn(website, "promotionalCollections") &&
          website.promotionalCollections?.map(({ id, title, productSlugs }) => (
            <FragranceShelf
              key={id}
              id={`group-${id}`}
              heading={title}
              cards={pickBySlug(cards, productSlugs)}
              storeSlug={store.slug}
              allHref={shopHref}
            />
          ))}

        {isPartOn(website, "newArrivals") && (
          <FragranceShelf
            id="new-arrivals"
            heading={hasNewArrivals ? headings.newArrivals : "More to explore"}
            cards={hasNewArrivals ? newArrivals : moreCards}
            storeSlug={store.slug}
            allHref={shopHref}
          />
        )}
      </div>

      <FragranceIntroAndHelp
        storeName={store.name}
        description={store.description}
        aboutHref={storeAboutHref(store)}
        helpHeading={words.help}
        whatsAppHref={whatsAppHref}
        showIntro={isPartOn(website, "story")}
        showHelp={isPartOn(website, "whatsappHelp")}
      />
    </>
  );
}
