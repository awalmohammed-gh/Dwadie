import type { ReactNode } from "react";
import { FilterCheckbox } from "@/components/marketplace/FilterCheckbox";
import { PriceRangeFilter } from "@/components/marketplace/PriceRangeFilter";
import { StorePriceSlider } from "@/components/store-website/StorePriceSlider";
import {
  StoreShopCategoryList,
  type StoreShopCategoryListProps,
} from "@/components/store-website/StoreShopCategoryList";
import { scentFamilies } from "@/lib/fragrance";
import { highestShopPrice, isOnOffer, type ShopChoices } from "@/lib/store-shop";
import type { StoreProductCard } from "@/lib/types";

// The filters of a Beauty (17.35) or Fragrance shop: the scent, when the
// products have one, then price, availability and offers, with
// the categories above them on computers. The same filters are in the sheet
// phones and tablets open, where the categories are a row above the products
// instead.
//
// Used by BeautyShop and FragranceShop, Client Components, which keep the
// choices.

type BeautyShopFiltersProps = {
  /** Every product of the page, before the filters. */
  cards: StoreProductCard[];
  choices: ShopChoices;
  onChange: (changed: Partial<ShopChoices>) => void;
};

// ── Styles ───────────────────────────────────────────────────

const groupStyles = "border-t border-store-primary/15 py-6 first:border-t-0 last:pb-2";
const headingStyles = "mb-3 font-heading text-lg leading-6 font-semibold text-foreground";

export function BeautyShopFilters({ cards, choices, onChange }: BeautyShopFiltersProps) {
  const inStockCount = cards.filter((card) => !card.outOfStock).length;
  const offerCount = cards.filter(isOnOffer).length;
  const families = scentFamilies(cards);

  function changeScent(name: string, isChosen: boolean) {
    const others = choices.scents.filter((scent) => scent !== name);
    onChange({ scents: isChosen ? [...others, name] : others });
  }

  return (
    <>
      {families.length > 1 && (
        <FilterGroup title="Scent">
          {families.map(({ name, productCount }) => (
            <FilterCheckbox
              key={name}
              label={name}
              count={productCount}
              checked={choices.scents.includes(name)}
              onChange={(event) => changeScent(name, event.target.checked)}
            />
          ))}
        </FilterGroup>
      )}

      <FilterGroup title="Price range">
        <StorePriceSlider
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

/** The categories, in a group like the filters. */
export function BeautyShopCategories(props: StoreShopCategoryListProps) {
  return (
    <FilterGroup title="Category">
      <StoreShopCategoryList {...props} />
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
