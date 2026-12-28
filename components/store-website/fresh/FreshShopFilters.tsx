import type { ReactNode } from "react";
import { FilterCheckbox } from "@/components/marketplace/FilterCheckbox";
import {
  StoreShopCategoryList,
  type StoreShopCategoryListProps,
} from "@/components/store-website/StoreShopCategoryList";
import { StorePriceChoices } from "@/components/store-website/StorePriceChoices";
import {
  changedList,
  hasSeveralPrices,
  listFilters,
  tickFilters,
  type ShopChoices,
} from "@/lib/store-shop";
import type { StoreProductCard } from "@/lib/types";

// The categories and filters of a Fresh shop (17.62): the price, what is in stock
// and what is on sale, and sizes and colours in a shop that has them. The same in
// the column on a computer and in the "Filters" sheet on a phone.
//
// A filter shows only when it has something to choose.
//
// Used by FreshShop, a Client Component, which keeps the choices.

type FreshShopFiltersProps = {
  /** Every product of the page, before the filters. */
  cards: StoreProductCard[];
  choices: ShopChoices;
  onChange: (changed: Partial<ShopChoices>) => void;
  categoryList: StoreShopCategoryListProps;
};

// A long list of sizes or colours stands in columns: three for short ones like
// "XL" and "42", and as many as fit when one is longer.
const mostInOneColumn = 6;
const longestShortChoice = 3;

function columnsFor(choices: string[]): string {
  if (choices.length <= mostInOneColumn) {
    return "";
  }
  const areShort = choices.every((choice) => choice.length <= longestShortChoice);
  return areShort ? "grid grid-cols-3 gap-x-2" : "grid grid-cols-[repeat(auto-fill,minmax(5.75rem,1fr))] gap-x-2";
}

export function FreshShopFilters({
  cards,
  choices,
  onChange,
  categoryList,
}: FreshShopFiltersProps) {
  const ticks = tickFilters(cards, choices);

  return (
    <div className="divide-y divide-border">
      {categoryList.categories.length > 1 && (
        <FilterGroup title="Categories">
          <StoreShopCategoryList {...categoryList} />
        </FilterGroup>
      )}

      {hasSeveralPrices(cards) && (
        <FilterGroup title="Price">
          <StorePriceChoices
            cards={cards}
            range={choices.price}
            onChange={(price) => onChange({ price })}
          />
        </FilterGroup>
      )}

      {listFilters(cards, choices, []).map(({ label, all, chosen, changeTo }) => (
        <FilterGroup key={label} title={label}>
          <div className={columnsFor(all)}>
            {all.map((choice) => (
              <FilterCheckbox
                key={choice}
                label={choice}
                checked={chosen.includes(choice)}
                onChange={(event) =>
                  onChange(changeTo(changedList(chosen, choice, event.target.checked)))
                }
              />
            ))}
          </div>
        </FilterGroup>
      ))}

      {ticks.length > 0 && (
        <div className="py-3">
          {ticks.map(({ label, isOn, changeTo }) => (
            <FilterCheckbox
              key={label}
              label={label}
              checked={isOn}
              onChange={(event) => onChange(changeTo(event.target.checked))}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function FilterGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section aria-label={title} className="py-5 first:pt-0">
      <h3 className="mb-2 font-heading text-base leading-6 font-extrabold">{title}</h3>
      {children}
    </section>
  );
}
