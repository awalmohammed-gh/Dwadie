import type { ReactNode } from "react";
import { FreshBanner } from "@/components/store-website/fresh/FreshBanner";
import { FreshCategoryGrid } from "@/components/store-website/fresh/FreshCategoryGrid";
import { FreshHighlights } from "@/components/store-website/fresh/FreshHighlights";
import { FreshProductRow } from "@/components/store-website/fresh/FreshProductRow";
import { FreshStoryAndHelp } from "@/components/store-website/fresh/FreshStoryAndHelp";
import { freshSectionsStyles } from "@/components/store-website/fresh/freshStyles";
import { freshWords } from "@/components/store-website/fresh/freshWords";
import { pickBySlug } from "@/lib/store-catalog";
import { moreStoreProducts, storeDeals } from "@/lib/store-home";
import type { CategoryTiles } from "@/lib/store-kinds";
import { fewestDeals, isPartOn, shownPromotion } from "@/lib/store-sections";
import {
  destinationHref,
  storeAboutHref,
  storeDealsHref,
  storeShopHref,
} from "@/lib/store-website";
import type {
  StoreCategoryLink,
  StorefrontStore,
  StoreProductCard,
  StoreSectionHeadings,
  StoreWebsite,
} from "@/lib/types";

// A Fresh store's homepage (17.61), like a neighbourhood supermarket: the
// categories come first, and every product has a shelf label with its price per
// kilo (FreshShelfLabel).
//
// The order of the sections is templateSections.fresh. A section with too
// little to show is left out.
//
// Runs in the browser, inside StoreHomeView.

type FreshHomeProps = {
  /** The opening section, in the design the vendor chose. */
  opening: ReactNode;
  store: StorefrontStore;
  website: StoreWebsite;
  headings: Required<StoreSectionHeadings>;
  /** Every category, for words that fit what the store sells. */
  categories: StoreCategoryLink[];
  showCategories: boolean;
  tiles: CategoryTiles;
  /** Where the categories' link leads. */
  allCategoriesHref: string;
  newArrivals: StoreProductCard[];
  featuredCards: StoreProductCard[];
  /** Every product. */
  cards: StoreProductCard[];
  /** A block for each kind of product, in a store with several. */
  departments: ReactNode;
  whatsAppHref?: string;
};

export function FreshHome({
  opening,
  store,
  website,
  headings,
  categories,
  showCategories,
  tiles,
  allCategoriesHref,
  newArrivals,
  featuredCards,
  cards,
  departments,
  whatsAppHref,
}: FreshHomeProps) {
  const words = freshWords(categories);
  const promotion = shownPromotion(website);
  const showNewArrivals = isPartOn(website, "newArrivals");
  const offers = storeDeals(cards);
  const showOffers = isPartOn(website, "deals") && offers.length >= fewestDeals("fresh");
  const groups = isPartOn(website, "promotionalCollections")
    ? (website.promotionalCollections ?? [])
    : [];

  const toShop = {
    storeSlug: store.slug,
    linkLabel: `See all ${cards.length}`,
    linkHref: storeShopHref(store),
  };

  return (
    <>
      {opening}

      <div className={freshSectionsStyles}>
        {showCategories && (
          <FreshCategoryGrid
            heading={headings.categories}
            tiles={tiles}
            allHref={allCategoriesHref}
            allLabel={tiles.allCount === undefined ? "Shop all" : "All categories"}
          />
        )}

        {isPartOn(website, "highlights") && (
          <FreshHighlights storeName={store.name} highlights={website.highlights} />
        )}

        {showOffers && (
          <FreshProductRow
            heading={headings.deals}
            headingId="store-deals-heading"
            cards={offers}
            storeSlug={store.slug}
            linkLabel="All offers"
            linkHref={storeDealsHref(store)}
          />
        )}

        {showNewArrivals && (
          <FreshProductRow
            heading={headings.newArrivals}
            headingId="store-new-heading"
            cards={newArrivals}
            {...toShop}
          />
        )}

        {isPartOn(website, "featuredProducts") && (
          <FreshProductRow
            heading={headings.featuredProducts}
            headingId="store-featured-heading"
            cards={featuredCards}
            whatsAppHref={whatsAppHref}
            {...toShop}
          />
        )}

        {/* With no new products chosen, the ones "Featured products" leaves out,
            unless each kind has a block of its own. */}
        {showNewArrivals && newArrivals.length === 0 && !departments && (
          <FreshProductRow
            heading="More from the shop"
            headingId="store-more-heading"
            cards={moreStoreProducts(cards, featuredCards)}
            {...toShop}
          />
        )}

        {groups.map(({ id, title, productSlugs }) => (
          <FreshProductRow
            key={id}
            heading={title}
            headingId={`fresh-group-${id}`}
            cards={pickBySlug(cards, productSlugs)}
            whatsAppHref={whatsAppHref}
            {...toShop}
          />
        ))}

        {departments}

        {promotion !== undefined && (
          <FreshBanner
            promotion={promotion}
            actionHref={destinationHref(store, promotion.action.to)}
          />
        )}

        <FreshStoryAndHelp
          storeName={store.name}
          story={website.story}
          aboutHref={storeAboutHref(store)}
          whatsAppHref={whatsAppHref}
          orderWords={words.order}
          responseTime={website.contact.responseTime}
          showStory={isPartOn(website, "story")}
          showWhatsAppHelp={isPartOn(website, "whatsappHelp")}
        />
      </div>
    </>
  );
}
