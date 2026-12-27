"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { WhatsAppIcon } from "@/app/_components/WhatsAppIcon";
import { MobileFilterButton } from "@/components/marketplace/MobileFilterButton";
import { MobileFilterSheet } from "@/components/marketplace/MobileFilterSheet";
import { SortingControl } from "@/components/marketplace/SortingControl";
import { BeautyProductCard } from "@/components/store-website/beauty/BeautyProductCard";
import {
  BeautyCategoryBanner,
  BeautyShopBanners,
} from "@/components/store-website/beauty/BeautyShopBanners";
import {
  BeautyShopCategories,
  BeautyShopFilters,
} from "@/components/store-website/beauty/BeautyShopFilters";
import {
  beautyOutlineStyles,
  beautyPageHeadingStyles,
} from "@/components/store-website/beauty/beautyStyles";
import { StoreCategoryLinks } from "@/components/store-website/StoreCategoryLinks";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { useStoreWebsite } from "@/components/store-website/useStoreWebsite";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Pagination } from "@/components/ui/Pagination";
import { storeDeals } from "@/lib/store-home";
import { kindOfCategory, severalKinds } from "@/lib/store-kinds";
import {
  activeFilterCount,
  chosenShopCards,
  everyProduct,
  readShopChoices,
  shopChoicesHref,
  shopPage,
  type ShopChoices,
} from "@/lib/store-shop";
import { destinationHref, storeDealsHref, storeShopHref } from "@/lib/store-website";
import { storeGreetingMessage } from "@/lib/storefront";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import type {
  StoreCategoryLink,
  StorefrontStore,
  StoreKind,
  StoreMenuLink,
  StoreProductCard,
  StoreWebsite,
} from "@/lib/types";

// The shop of a Beauty store, and each of its categories and kinds of products
// (17.35, 17.38): the filters
// in a column on the left, and the products on the right, eight to a page.
//
// The shop's first page also has banners: the offers and the promotion above
// the products, and a category after the first row. They step aside once a
// shopper filters or moves to another page.
//
// The filters, the order and the page are in the address (lib/store-shop.ts).
//
// Client Component: it reads and changes the address.

type BeautyShopProps = {
  store: StorefrontStore;
  /** The website as it was built; the vendor's saved one replaces it. */
  website: StoreWebsite;
  /** The products of this page: the whole shop, one kind or one category. */
  cards: StoreProductCard[];
  categories: StoreCategoryLink[];
  /** How many products the whole shop has. */
  shopCount: number;
  /** The kind or the category being shown. Left out on the shop page. */
  kind?: StoreKind;
  category?: StoreCategoryLink;
  breadcrumbItems: StoreMenuLink[];
};

// A shop with fewer products than this fits on one screen: no filters.
const fewestToFilter = 5;

// The banner between the products comes after the first row on a computer.
const productsBeforeBanner = 4;

// ── Styles ───────────────────────────────────────────────────

const layoutStyles = "xl:grid xl:grid-cols-[15.5rem_minmax(0,1fr)] xl:items-start xl:gap-9";
const sidebarStyles = "rounded-xl border border-store-primary/15 bg-surface px-5 pt-5 pb-3";

const toolbarStyles = "flex min-h-11 flex-wrap items-center justify-between gap-x-4 gap-y-3";
const countStyles = "text-[15px] text-muted-foreground max-xl:order-last max-xl:w-full";

// dense: on tablets the products after the banner fill the row before it.
const gridStyles =
  "mt-5 grid grid-flow-row-dense grid-cols-2 gap-x-3 gap-y-9 sm:gap-x-5 md:grid-cols-3 " +
  "lg:grid-cols-4 lg:gap-y-11";
const photoSizes = "(min-width: 1024px) 240px, (min-width: 768px) 33vw, 50vw";

const footStyles =
  "mt-10 flex flex-col gap-4 border-t border-store-primary/15 pt-5 md:flex-row md:items-center " +
  "md:justify-between lg:mt-12";

export function BeautyShop(props: BeautyShopProps) {
  // Until the address is read, everything shows in the store's own order.
  return (
    <Suspense fallback={<BeautyShopPage {...props} choices={everyProduct} onChoose={() => {}} />}>
      <BeautyShopFromAddress {...props} />
    </Suspense>
  );
}

function BeautyShopFromAddress(props: BeautyShopProps) {
  const address = useSearchParams().toString();

  // The address follows a moment after a choice, so the choice itself is shown
  // until it does: a ticked box never flickers. Once the address has changed,
  // whoever changed it, it is right again.
  const [lastAddress, setLastAddress] = useState(address);
  const [justChosen, setJustChosen] = useState<ShopChoices>();
  if (address !== lastAddress) {
    setLastAddress(address);
    setJustChosen(undefined);
  }

  return (
    <BeautyShopPage
      {...props}
      choices={justChosen ?? readShopChoices(new URLSearchParams(address))}
      onChoose={setJustChosen}
    />
  );
}

function BeautyShopPage({
  store,
  website: builtWebsite,
  cards,
  categories,
  shopCount,
  kind,
  category,
  breadcrumbItems,
  choices,
  onChoose,
}: BeautyShopProps & { choices: ShopChoices; onChoose: (choices: ShopChoices) => void }) {
  const website = useStoreWebsite(builtWebsite);
  const [filtersAreOpen, setFiltersAreOpen] = useState(false);

  const shopHref = storeShopHref(store);
  const pageHref = category?.href ?? kind?.href ?? shopHref;
  const pageName = category?.name ?? kind?.name;
  const currentKind = kind ?? kindOfCategory(severalKinds(store, categories), category?.slug);

  const chosen = chosenShopCards(cards, choices);
  const shown = shopPage(chosen, choices.page);
  const filterCount = activeFilterCount(choices);
  const hasFilters = shopCount >= fewestToFilter;

  // The banners belong to the shop as it opens.
  const isFirstPage = pageName === undefined && shown.page === 1;
  const isUntouched = filterCount === 0 && choices.sort === "recommended";
  const bannerCategory = categories.find(
    ({ slug, imageSrc }) => slug === website.featuredCategorySlugs[0] && imageSrc !== undefined,
  );
  const showsCategoryBanner =
    isFirstPage && isUntouched && shown.cards.length > productsBeforeBanner;

  // The address changes at once, without loading the page again. Next.js
  // gives the new one to useSearchParams.
  function change(changed: Partial<ShopChoices>) {
    const nextChoices = { ...choices, page: 1, ...changed };
    onChoose(nextChoices);
    window.history.replaceState(null, "", shopChoicesHref(pageHref, nextChoices));
  }

  function clearFilters() {
    change({ ...everyProduct, sort: choices.sort });
  }

  const countText = `${chosen.length} ${chosen.length === 1 ? "product" : "products"}`;
  const title = pageName ?? "Shop all products";
  const filters = <BeautyShopFilters cards={cards} choices={choices} onChange={change} />;

  return (
    <StoreContainer className="pb-16">
      <Breadcrumbs
        items={breadcrumbItems}
        current={pageName ?? "Shop"}
        className="py-5 lg:py-6"
      />
      <h1 className={`${beautyPageHeadingStyles} text-store-primary!`}>{title}</h1>
      {category?.description !== undefined && (
        <p className="mt-2 max-w-[38rem] text-base leading-7 text-foreground/80">
          {category.description}
        </p>
      )}

      {isFirstPage && (
        <BeautyShopBanners
          offers={storeDeals(cards)}
          offersHref={storeDealsHref(store)}
          offersPhoto={website.story.image}
          promotion={website.promotion}
          promotionHref={
            website.promotion && destinationHref(store, website.promotion.action.to)
          }
          className="mt-6 lg:mt-8"
        />
      )}

      <div className={`mt-8 lg:mt-10 ${hasFilters ? layoutStyles : ""}`}>
        {hasFilters && (
          <aside aria-label="Filters" className="max-xl:hidden">
            <div className={sidebarStyles}>
              <div className="flex min-h-9 items-center justify-between pb-4">
                <h2 className="font-heading text-xl font-semibold">Filters</h2>
                {filterCount > 0 && (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="min-h-9 text-sm font-medium text-store-primary underline underline-offset-4"
                  >
                    Clear all
                  </button>
                )}
              </div>
              <div className="border-t border-store-primary/15">
                <BeautyShopCategories
                  store={store}
                  categories={categories}
                  shopCount={shopCount}
                  currentKind={currentKind}
                  currentSlug={category?.slug}
                />
                <div className="border-t border-store-primary/15">{filters}</div>
              </div>
            </div>
            <ShopHelp store={store} responseTime={website.contact.responseTime} />
          </aside>
        )}

        <div className="min-w-0">
          <div className={hasFilters ? "xl:hidden" : undefined}>
            <StoreCategoryLinks
              store={store}
              categories={categories}
              currentKind={currentKind}
              currentSlug={category?.slug}
              className="mb-5"
            />
          </div>

          <div className={toolbarStyles}>
            <p role="status" className={countStyles}>
              {countText}
            </p>
            {hasFilters && (
              <MobileFilterButton
                activeCount={filterCount}
                expanded={filtersAreOpen}
                onClick={() => setFiltersAreOpen(true)}
                className="xl:hidden"
              />
            )}
            <SortingControl
              value={choices.sort}
              onSortChange={(sort) => change({ sort })}
              compactOnMobile
            />
          </div>

          {chosen.length === 0 ? (
            <div className="py-14">
              <h2 className="font-heading text-xl font-semibold">Nothing fits these filters</h2>
              <p className="mt-2 text-base leading-7 text-foreground/80">
                Try a wider price range, or see everything again.
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className={`${beautyOutlineStyles} mt-5`}
              >
                Clear filters
              </button>
            </div>
          ) : (
            <ul role="list" aria-label={pageName ?? `${store.name} products`} className={gridStyles}>
              {shown.cards.slice(0, productsBeforeBanner).map((card) => (
                <ShopItem key={card.slug} card={card} storeSlug={store.slug} />
              ))}
              {showsCategoryBanner && bannerCategory !== undefined && (
                <li className="col-span-full">
                  <BeautyCategoryBanner category={bannerCategory} />
                </li>
              )}
              {shown.cards.slice(productsBeforeBanner).map((card) => (
                <ShopItem key={card.slug} card={card} storeSlug={store.slug} />
              ))}
            </ul>
          )}

          {chosen.length > 0 && (
            <div className={footStyles}>
              <p className="text-[15px] text-muted-foreground">
                Showing {shown.first} to {shown.last} of {countText}
              </p>
              <Pagination
                currentPage={shown.page}
                totalPages={shown.pageCount}
                getPageHref={(page) => shopChoicesHref(pageHref, { ...choices, page })}
                label="Product pages"
                className="md:-mr-3"
              />
            </div>
          )}
        </div>
      </div>

      <MobileFilterSheet
        open={filtersAreOpen}
        onClose={() => setFiltersAreOpen(false)}
        resultCount={chosen.length}
        activeCount={filterCount}
        onClearAll={clearFilters}
      >
        {filters}
      </MobileFilterSheet>
    </StoreContainer>
  );
}

function ShopItem({ card, storeSlug }: { card: StoreProductCard; storeSlug: string }) {
  return (
    <li>
      <BeautyProductCard card={card} storeSlug={storeSlug} imageSizes={photoSizes} />
    </li>
  );
}

/** Under the filters: help with choosing, on WhatsApp. */
function ShopHelp({ store, responseTime }: { store: StorefrontStore; responseTime: string }) {
  const href = buildWhatsAppUrl(store.whatsAppNumber, storeGreetingMessage(store));
  if (href === undefined) {
    return null;
  }

  return (
    <div className="mt-5 rounded-xl bg-store-band p-5">
      <h2 className="font-heading text-lg leading-6 font-semibold text-store-primary">
        Not sure what to choose?
      </h2>
      <p className="mt-2 text-[15px] leading-6 text-foreground/80">{responseTime}</p>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`${beautyOutlineStyles} mt-4 min-h-11! w-full px-3!`}
      >
        <WhatsAppIcon className="size-5" />
        Ask on WhatsApp
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </div>
  );
}
