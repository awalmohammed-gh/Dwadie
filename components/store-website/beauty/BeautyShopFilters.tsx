import type { ReactNode } from "react";
import Link from "next/link";
import { FilterCheckbox } from "@/components/marketplace/FilterCheckbox";
import { PriceRangeFilter } from "@/components/marketplace/PriceRangeFilter";
import { BeautyPriceSlider } from "@/components/store-website/beauty/BeautyPriceSlider";
import { highestShopPrice, isOnOffer, type ShopChoices } from "@/lib/store-shop";
import type { StoreCategoryLink, StoreProductCard } from "@/lib/types";

// The filters of a Beauty shop (17.35): price, availability and offers, with
// the categories above them on computers. The same filters are in the sheet
// phones and tablets open, where the categories are a row above the products
// instead.
//
// Used by BeautyShop, a Client Component, which keeps the choices.

type BeautyShopFiltersProps = {
  /** Every product of the page, before the filters. */
  cards: StoreProductCard[];
  choices: ShopChoices;
  onChange: (changed: Partial<ShopChoices>) => void;
};

// ── Styles ───────────────────────────────────────────────────

const groupStyles = "border-t border-store-primary/15 py-6 first:border-t-0 last:pb-2";
const headingStyles = "mb-3 font-heading text-lg leading-6 font-semibold text-foreground";

const categoryStyles =
  "group flex min-h-10 items-center gap-3 rounded-sm text-[15px] leading-5 text-foreground/85 " +
  "hover:text-store-primary aria-[current=page]:font-semibold " +
  "aria-[current=page]:text-foreground";
// The dot beside a category, filled for the one being shown.
const dotStyles =
  "grid size-4.5 shrink-0 place-items-center rounded-full border-[1.5px] border-input bg-surface " +
  "transition-colors duration-150 group-hover:border-store-primary " +
  "group-aria-[current=page]:border-store-primary group-aria-[current=page]:bg-store-primary " +
  "after:size-1.5 after:rounded-full after:bg-surface";
const countStyles = "ml-auto text-sm font-normal text-muted-foreground tabular-nums";

export function BeautyShopFilters({ cards, choices, onChange }: BeautyShopFiltersProps) {
  const inStockCount = cards.filter((card) => !card.outOfStock).length;
  const offerCount = cards.filter(isOnOffer).length;

  return (
    <>
      <FilterGroup title="Price range">
        <BeautyPriceSlider
          range={choices.price}
          highest={highestShopPrice(cards)}
          onRangeChange={(price) => onChange({ price })}
        />
        <PriceRangeFilter
          range={choices.price}
          onRangeChange={(price) => onChange({ price })}
          className="mt-3"
        />
      </FilterGroup>

      <FilterGroup title="Availability">
        <FilterCheckbox
          label="In stock"
          count={inStockCount}
          checked={choices.inStockOnly}
          onChange={(event) => onChange({ inStockOnly: event.target.checked })}
        />
      </FilterGroup>

      {offerCount > 0 && (
        <FilterGroup title="Offers">
          <FilterCheckbox
            label="On sale"
            count={offerCount}
            checked={choices.offersOnly}
            onChange={(event) => onChange({ offersOnly: event.target.checked })}
          />
        </FilterGroup>
      )}
    </>
  );
}

type BeautyShopCategoriesProps = {
  categories: StoreCategoryLink[];
  shopHref: string;
  /** How many products the whole shop has. */
  shopCount: number;
  /** The category being shown. Left out on the shop page. */
  currentSlug?: string;
};

/** Every category is a page of its own, so these are links. */
export function BeautyShopCategories({
  categories,
  shopHref,
  shopCount,
  currentSlug,
}: BeautyShopCategoriesProps) {
  const links = [
    { slug: undefined, name: "All products", href: shopHref, productCount: shopCount },
    ...categories,
  ];

  return (
    <FilterGroup title="Category">
      <ul role="list">
        {links.map(({ slug, name, href, productCount }) => (
          <li key={href}>
            <Link
              href={href}
              aria-current={slug === currentSlug ? "page" : undefined}
              className={categoryStyles}
            >
              <span aria-hidden="true" className={dotStyles} />
              {name}
              <span className={countStyles}>
                {productCount}
                <span className="sr-only"> products</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </FilterGroup>
  );
}

function FilterGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section aria-label={title} className={groupStyles}>
      <h3 className={headingStyles}>{title}</h3>
      {children}
    </section>
  );
}
