"use client";

import { useId, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { FilterCheckbox } from "@/components/marketplace/FilterCheckbox";
import { PriceRangeFilter } from "@/components/marketplace/PriceRangeFilter";
import { StorePriceSlider } from "@/components/store-website/StorePriceSlider";
import { detailChoicesIn, detailFilters } from "@/lib/store-details";
import {
  changedList,
  highestShopPrice,
  isOnOffer,
  priceRangeText,
  shopColours,
  shopSizes,
  type ShopChoices,
} from "@/lib/store-shop";
import type { StoreProductCard } from "@/lib/types";

// The filters of a Tech shop (17.58), from what the vendor answered in the
// product form: price, brand, storage, memory and condition, then size and
// colour in a shop that sells clothes too.
//
//   "strip"  from 768px, under the page's name: each filter is a cell that says
//            what is chosen and opens its choices
//   "sheet"  on phones, one under the other in the "Filters" sheet
//
// A filter shows only when its products have different answers.
//
// Client Component: it opens the choices. TechShop keeps what is chosen.

type TechShopFiltersProps = {
  /** Every product of the page, before the filters. */
  cards: StoreProductCard[];
  choices: ShopChoices;
  onChange: (changed: Partial<ShopChoices>) => void;
  look: "strip" | "sheet";
};

type FilterGroup = {
  label: string;
  /** What is chosen, e.g. "256 GB, 512 GB". */
  chosen: string;
  choices: ReactNode;
};

const nothingChosen = "Any";

// ── Styles ───────────────────────────────────────────────────

// The gaps between the cells show the grey behind them as thin lines, however
// many rows the cells take.
const stripStyles = "flex flex-wrap gap-px bg-border max-md:hidden";
const cellStyles = "min-w-37 flex-1 bg-surface";
const cellButtonStyles =
  "group flex h-17 w-full items-center gap-2 px-4 text-left -outline-offset-2 " +
  "transition-colors duration-150 hover:bg-store-band aria-expanded:bg-store-band lg:px-5";
const cellNameStyles = "block text-[13px] leading-5 text-muted-foreground";
const cellChosenStyles = "block truncate text-[15px] leading-5 font-semibold";
const arrowStyles =
  "ml-auto size-4 shrink-0 text-muted-foreground transition-transform duration-150 " +
  "group-aria-expanded:rotate-180";
const tickCellStyles = "grid flex-none items-center bg-surface px-4 max-lg:flex-1 lg:px-5";

// Under its cell where the browser can place it, or else in the middle.
const choicesPanelStyles =
  "w-72 max-w-[calc(100vw-2rem)] max-h-96 overflow-y-auto overscroll-contain rounded-xl border " +
  "border-border bg-surface px-4 py-3 text-foreground shadow-[0_12px_32px_rgb(15_31_58/0.16)] " +
  "supports-[anchor-name:--a]:inset-auto supports-[anchor-name:--a]:mx-0 " +
  "supports-[anchor-name:--a]:my-1.5 supports-[anchor-name:--a]:[position-area:block-end_span-inline-end] " +
  "supports-[anchor-name:--a]:[position-try-fallbacks:flip-inline,flip-block]";

const sheetGroupStyles = "border-b border-border py-4 last:border-b-0";
const sheetHeadingStyles = "mb-1.5 font-heading text-base leading-6 font-bold";

export function TechShopFilters({ cards, choices, onChange, look }: TechShopFiltersProps) {
  const groups = filterGroups(cards, choices, onChange);
  const ticks = [
    {
      label: "In stock",
      isUseful: cards.some((card) => card.outOfStock) || choices.inStockOnly,
      isOn: choices.inStockOnly,
      change: (isOn: boolean) => onChange({ inStockOnly: isOn }),
    },
    {
      label: "On sale",
      isUseful: cards.some(isOnOffer) || choices.offersOnly,
      isOn: choices.offersOnly,
      change: (isOn: boolean) => onChange({ offersOnly: isOn }),
    },
  ].filter(({ isUseful }) => isUseful);

  const tickBoxes = ticks.map(({ label, isOn, change }) => (
    <div key={label} className={look === "strip" ? tickCellStyles : undefined}>
      <FilterCheckbox
        label={label}
        checked={isOn}
        onChange={(event) => change(event.target.checked)}
      />
    </div>
  ));

  if (look === "strip") {
    return (
      <div role="group" aria-label="Filters" className={stripStyles}>
        {groups.map((group) => (
          <FilterCell key={group.label} {...group} />
        ))}
        {tickBoxes}
      </div>
    );
  }
  return (
    <>
      {groups.map((group) => (
        <section key={group.label} aria-label={group.label} className={sheetGroupStyles}>
          <h3 className={sheetHeadingStyles}>{group.label}</h3>
          {group.choices}
        </section>
      ))}
      {tickBoxes.length > 0 && <div className="py-2">{tickBoxes}</div>}
    </>
  );
}

/** The filters that would change something, with their choices. */
function filterGroups(
  cards: StoreProductCard[],
  choices: ShopChoices,
  onChange: TechShopFiltersProps["onChange"],
): FilterGroup[] {
  const lists = [
    ...detailFilters.map((filter) => ({
      label: filter.label,
      all: detailChoicesIn(cards, filter),
      chosen: choices.details[filter.key] ?? [],
      choose: (list: string[]) =>
        onChange({ details: { ...choices.details, [filter.key]: list } }),
    })),
    {
      label: "Size",
      all: shopSizes(cards),
      chosen: choices.sizes,
      choose: (sizes: string[]) => onChange({ sizes }),
    },
    {
      label: "Colour",
      all: shopColours(cards),
      chosen: choices.colours,
      choose: (colours: string[]) => onChange({ colours }),
    },
  ].filter(({ all }) => all.length > 1);

  const groups = lists.map(({ label, all, chosen, choose }) => ({
    label,
    chosen: chosen.join(", ") || nothingChosen,
    choices: all.map((choice) => (
      <FilterCheckbox
        key={choice}
        label={choice}
        checked={chosen.includes(choice)}
        onChange={(event) => choose(changedList(chosen, choice, event.target.checked))}
      />
    )),
  }));

  const hasSeveralPrices = new Set(cards.map(({ price }) => price)).size > 1;
  if (!hasSeveralPrices) {
    return groups;
  }
  const price = {
    label: "Price",
    chosen: priceRangeText(choices.price) ?? nothingChosen,
    choices: (
      <>
        <StorePriceSlider
          range={choices.price}
          highest={highestShopPrice(cards)}
          onRangeChange={(range) => onChange({ price: range })}
          look="hollow"
        />
        <PriceRangeFilter
          range={choices.price}
          onRangeChange={(range) => onChange({ price: range })}
          hideLabels
          className="mt-3 pb-1"
        />
      </>
    ),
  };
  return [price, ...groups];
}

/** One filter in the strip. The browser closes its choices on Esc, a press
    outside, or when another opens. */
function FilterCell({ label, chosen, choices }: FilterGroup) {
  const id = useId();
  const [isOpen, setIsOpen] = useState(false);
  const panelId = `${id}-choices`;
  const anchorName = `--filter-${id}`;

  return (
    <div className={cellStyles}>
      <button
        type="button"
        popoverTarget={panelId}
        aria-expanded={isOpen}
        aria-controls={panelId}
        style={{ anchorName }}
        className={cellButtonStyles}
      >
        <span className="min-w-0">
          <span className={cellNameStyles}>{label}</span>{" "}
          <span
            className={`${cellChosenStyles} ${chosen === nothingChosen ? "" : "text-store-action"}`}
          >
            {chosen}
          </span>
        </span>
        <ChevronDown aria-hidden="true" className={arrowStyles} />
      </button>
      <div
        id={panelId}
        popover="auto"
        role="group"
        aria-label={label}
        onToggle={(event) => setIsOpen(event.newState === "open")}
        style={{ positionAnchor: anchorName }}
        className={choicesPanelStyles}
      >
        {choices}
      </div>
    </div>
  );
}
