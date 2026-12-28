import type { ReactNode } from "react";
import { Check, ChevronDown } from "lucide-react";
import { FilterCheckbox } from "@/components/marketplace/FilterCheckbox";
import { PriceRangeFilter } from "@/components/marketplace/PriceRangeFilter";
import { StorePriceSlider } from "@/components/store-website/StorePriceSlider";
import { dotColourFor } from "@/lib/colour-names";
import {
  highestShopPrice,
  isOnOffer,
  shopColours,
  shopSizes,
  type ShopChoices,
} from "@/lib/store-shop";
import type { StoreProductCard } from "@/lib/types";

// The filters of a Boutique shop (17.57): size, colour, price, then what is in
// stock and on sale. Each of the first three can be folded away.
//
// A filter shows only when it would change something: one size, one colour, or
// a shop where everything is in stock, has nothing to choose.
//
// Used by BoutiqueShop, a Client Component, which keeps the choices.

type BoutiqueShopFiltersProps = {
  /** Every product of the page, before the filters. */
  cards: StoreProductCard[];
  choices: ShopChoices;
  onChange: (changed: Partial<ShopChoices>) => void;
};

// Up to this many sizes are one under the other. More stand in columns: four
// for short ones like "XL" and "42", two when one is longer, like "UK 12".
const mostSizesInOneColumn = 6;
const longestShortSize = 3;

// ── Styles ───────────────────────────────────────────────────

// list-none and the marker line take the browser's own arrow away.
const groupStyles = "group border-b border-foreground/15 last:border-b-0";
const summaryStyles =
  "flex min-h-14 cursor-pointer list-none items-center justify-between rounded-sm " +
  "[&::-webkit-details-marker]:hidden";
const headingStyles = "font-sans text-base leading-6 font-semibold";
const arrowStyles =
  "size-5 text-foreground/70 transition-transform duration-150 group-open:rotate-180 " +
  "motion-reduce:transition-none";
const groupBodyStyles = "pb-5";

const shortSizeColumns = "grid grid-cols-4 gap-x-1.5";
const longSizeColumns = "grid grid-cols-2 gap-x-3";

const coloursStyles = "grid grid-cols-[repeat(auto-fill,minmax(3.25rem,1fr))] gap-y-3 pt-1";
const colourStyles =
  "relative flex cursor-pointer flex-col items-center gap-1.5 text-center text-xs leading-4 " +
  "has-checked:font-semibold";
// The checkbox lies over the dot and its name, so both can be pressed.
const colourInputStyles =
  "peer absolute inset-0 size-full cursor-pointer appearance-none rounded-sm";
const dotStyles =
  "grid size-8 place-items-center rounded-full border border-foreground/20 " +
  "outline-offset-2 outline-store-action peer-checked:outline-2 " +
  "[&_svg]:opacity-0 peer-checked:[&_svg]:opacity-100";
// A white tick with a dark edge can be seen on every colour.
const tickStyles = "size-4 text-surface drop-shadow-[0_0_1.5px_rgb(0_0_0/0.9)]";

/** How a shop's sizes stand under each other. */
function sizeLayout(sizes: string[]): string | undefined {
  if (sizes.length <= mostSizesInOneColumn) {
    return undefined;
  }
  const areShort = sizes.every((size) => size.length <= longestShortSize);
  return areShort ? shortSizeColumns : longSizeColumns;
}

/** The list with one choice added or taken away. */
function changedList(list: string[], choice: string, isChosen: boolean): string[] {
  const others = list.filter((other) => other !== choice);
  return isChosen ? [...others, choice] : others;
}

export function BoutiqueShopFilters({ cards, choices, onChange }: BoutiqueShopFiltersProps) {
  const sizes = shopSizes(cards);
  const colours = shopColours(cards);
  const hasSoldOut = cards.some((card) => card.outOfStock);
  const hasOffers = cards.some(isOnOffer);

  // "S, M, L" and "40, 41, 42" are different things, so numbers start a new row.
  const isNumber = (size: string) => /^\d/.test(size);
  const sizeLists = [
    sizes.filter((size) => !isNumber(size)),
    sizes.filter(isNumber),
  ].filter((list) => list.length > 0);

  return (
    <>
      {sizes.length > 1 && (
        <FilterGroup title="Size">
          <div className="flex flex-col gap-2">
            {sizeLists.map((list) => (
              <div key={list[0]} className={sizeLayout(sizes)}>
                {list.map((size) => (
                  <FilterCheckbox
                    key={size}
                    label={size}
                    checked={choices.sizes.includes(size)}
                    onChange={(event) =>
                      onChange({ sizes: changedList(choices.sizes, size, event.target.checked) })
                    }
                  />
                ))}
              </div>
            ))}
          </div>
        </FilterGroup>
      )}

      {colours.length > 1 && (
        <FilterGroup title="Colour">
          <div className={coloursStyles}>
            {colours.map((colour) => (
              <label key={colour} className={colourStyles}>
                <input
                  type="checkbox"
                  checked={choices.colours.includes(colour)}
                  onChange={(event) =>
                    onChange({
                      colours: changedList(choices.colours, colour, event.target.checked),
                    })
                  }
                  className={colourInputStyles}
                />
                <span
                  aria-hidden="true"
                  className={dotStyles}
                  style={{ backgroundColor: dotColourFor(colour) }}
                >
                  <Check strokeWidth={3} className={tickStyles} />
                </span>
                {colour}
              </label>
            ))}
          </div>
        </FilterGroup>
      )}

      <FilterGroup title="Price range">
        <StorePriceSlider
          range={choices.price}
          highest={highestShopPrice(cards)}
          onRangeChange={(price) => onChange({ price })}
          look="hollow"
        />
        <PriceRangeFilter
          range={choices.price}
          onRangeChange={(price) => onChange({ price })}
          hideLabels
          className="mt-3"
        />
      </FilterGroup>

      {(hasSoldOut || hasOffers) && (
        <div className="py-3">
          {hasSoldOut && (
            <FilterCheckbox
              label="In stock"
              checked={choices.inStockOnly}
              onChange={(event) => onChange({ inStockOnly: event.target.checked })}
            />
          )}
          {hasOffers && (
            <FilterCheckbox
              label="On sale"
              checked={choices.offersOnly}
              onChange={(event) => onChange({ offersOnly: event.target.checked })}
            />
          )}
        </div>
      )}
    </>
  );
}

/** A filter that folds away under its name. It starts open. */
function FilterGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details open className={groupStyles}>
      <summary className={summaryStyles}>
        <h3 className={headingStyles}>{title}</h3>
        <ChevronDown aria-hidden="true" strokeWidth={1.75} className={arrowStyles} />
      </summary>
      <div role="group" aria-label={title} className={groupBodyStyles}>
        {children}
      </div>
    </details>
  );
}
