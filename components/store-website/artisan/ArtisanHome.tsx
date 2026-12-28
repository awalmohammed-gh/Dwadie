import type { ReactNode } from "react";
import { StoreHighlights } from "@/components/store-website/StoreHighlights";
import { ArtisanBanner } from "@/components/store-website/artisan/ArtisanBanner";
import { ArtisanCloseUp } from "@/components/store-website/artisan/ArtisanCloseUp";
import { ArtisanCollections } from "@/components/store-website/artisan/ArtisanCollections";
import { ArtisanMaterials } from "@/components/store-website/artisan/ArtisanMaterials";
import { ArtisanProductRow } from "@/components/store-website/artisan/ArtisanProductRow";
import { ArtisanStoryAndHelp } from "@/components/store-website/artisan/ArtisanStoryAndHelp";
import { artisanSectionsStyles } from "@/components/store-website/artisan/artisanStyles";
import { ArtisanWeave } from "@/components/store-website/artisan/ArtisanWeave";
import {
  closeUpProduct,
  materialTiles,
  moreStoreProducts,
  storeDeals,
} from "@/lib/store-home";
import type { CategoryTiles } from "@/lib/store-kinds";
import { fewestDeals, isPartOn, shownPromotion } from "@/lib/store-sections";
import {
  destinationHref,
  storeAboutHref,
  storeDealsHref,
  storeShopHref,
} from "@/lib/store-website";
import type {
  StorefrontStore,
  StoreProductCard,
  StoreSectionHeadings,
  StoreWebsite,
} from "@/lib/types";

// An Artisan store's homepage (17.59), like a craft market: large clear photos,
// and what each piece is made of. The woven band from the checkout runs under
// the opening.
//
// The order of the sections is templateSections.artisan. A section with too
// little to show is left out.
//
// Runs in the browser, inside StoreHomeView.

type ArtisanHomeProps = {
  /** The opening section, in the design the vendor chose. */
  opening: ReactNode;
  store: StorefrontStore;
  website: StoreWebsite;
  headings: Required<StoreSectionHeadings>;
  showCategories: boolean;
  tiles: CategoryTiles;
  /** Where the categories' "View all" leads. */
  allCategoriesHref: string;
  newArrivals: StoreProductCard[];
  featuredCards: StoreProductCard[];
  /** Every product. */
  cards: StoreProductCard[];
  /** A block for each kind of product, in a store with several. */
  departments: ReactNode;
  whatsAppHref?: string;
};

export function ArtisanHome({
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
}: ArtisanHomeProps) {
  const shopHref = storeShopHref(store);
  const promotion = shownPromotion(website);
  const showNewArrivals = isPartOn(website, "newArrivals");

  const closeUp = isPartOn(website, "closeUp") ? closeUpProduct(featuredCards) : undefined;
  // The product shown large is not in the row above it too.
  const featuredRow = featuredCards.filter((card) => card !== closeUp);

  const offers = storeDeals(cards);
  const showOffers = isPartOn(website, "deals") && offers.length >= fewestDeals("artisan");

  return (
    <>
      {opening}
      <ArtisanWeave />
      {isPartOn(website, "highlights") && (
        <StoreHighlights storeName={store.name} highlights={website.highlights} />
      )}

      <div className={artisanSectionsStyles}>
        {showCategories && (
          <ArtisanCollections
            heading={headings.categories}
            tiles={tiles}
            allHref={allCategoriesHref}
          />
        )}

        {showNewArrivals && (
          <ArtisanProductRow
            heading={headings.newArrivals}
            headingId="store-new-heading"
            cards={newArrivals}
            storeSlug={store.slug}
            linkLabel="Shop all"
            linkHref={shopHref}
          />
        )}

        {isPartOn(website, "featuredProducts") && (
          <ArtisanProductRow
            heading={headings.featuredProducts}
            headingId="store-featured-heading"
            cards={featuredRow}
            storeSlug={store.slug}
            linkLabel="Shop all"
            linkHref={shopHref}
            whatsAppHref={whatsAppHref}
          />
        )}

        {/* With no new products chosen, the ones "Featured products" leaves out,
            unless each kind has a block of its own. */}
        {showNewArrivals && newArrivals.length === 0 && !departments && (
          <ArtisanProductRow
            heading="More to explore"
            headingId="store-more-heading"
            cards={moreStoreProducts(cards, featuredCards)}
            storeSlug={store.slug}
            linkLabel="Shop all"
            linkHref={shopHref}
          />
        )}

        {closeUp !== undefined && (
          <ArtisanCloseUp heading={headings.closeUp} card={closeUp} storeSlug={store.slug} />
        )}

        {showOffers && (
          <ArtisanProductRow
            heading={headings.deals}
            headingId="store-deals-heading"
            cards={offers}
            storeSlug={store.slug}
            linkLabel="See all offers"
            linkHref={storeDealsHref(store)}
          />
        )}

        {isPartOn(website, "materials") && (
          <ArtisanMaterials
            heading={headings.materials}
            materials={materialTiles(cards)}
            shopHref={shopHref}
          />
        )}

        {departments}

        {promotion !== undefined && (
          <ArtisanBanner
            promotion={promotion}
            actionHref={destinationHref(store, promotion.action.to)}
          />
        )}

        <ArtisanStoryAndHelp
          storeName={store.name}
          story={website.story}
          aboutHref={storeAboutHref(store)}
          whatsAppHref={whatsAppHref}
          responseTime={website.contact.responseTime}
          showStory={isPartOn(website, "story")}
          showWhatsAppHelp={isPartOn(website, "whatsappHelp")}
        />
      </div>
    </>
  );
}
