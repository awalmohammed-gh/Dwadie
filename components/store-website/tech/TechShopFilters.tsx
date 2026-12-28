"use client";

import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { FilterCheckbox } from "@/components/marketplace/FilterCheckbox";
import { StoreFilterMenu } from "@/components/store-website/StoreFilterMenu";
import { StorePriceChoices } from "@/components/store-website/StorePriceChoices";
import type { DetailFilterKey } from "@/lib/store-details";
import {
  changedList,
  hasSeveralPrices,
  listFilters,
  priceRangeText,
  tickFilters,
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

const techDetails: DetailFilterKey[] = ["brand", "storage", "memory", "condition"];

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

const sheetGroupStyles = "border-b border-border py-4 last:border-b-0";
const sheetHeadingStyles = "mb-1.5 font-heading text-base leading-6 font-bold";

export function TechShopFilters({ cards, choices, onChange, look }: TechShopFiltersProps) {
  const groups = filterGroups(cards, choices, onChange);
  const tickBoxes = tickFilters(cards, choices).map(({ label, isOn, changeTo }) => (
    <div key={label} className={look === "strip" ? tickCellStyles : undefined}>
      <FilterCheckbox
        label={label}
        checked={isOn}
        onChange={(event) => onChange(changeTo(event.target.checked))}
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
  const lists = listFilters(cards, choices, techDetails);
  const groups = lists.map(({ label, all, chosen, changeTo }) => ({
    label,
    chosen: chosen.join(", ") || nothingChosen,
    choices: all.map((choice) => (
      <FilterCheckbox
        key={choice}
        label={choice}
        checked={chosen.includes(choice)}
        onChange={(event) =>
          onChange(changeTo(changedList(chosen, choice, event.target.checked)))
        }
      />
    )),
  }));

  if (!hasSeveralPrices(cards)) {
    return groups;
  }
  const price = {
    label: "Price",
    chosen: priceRangeText(choices.price) ?? nothingChosen,
    choices: (
      <StorePriceChoices
        cards={cards}
        range={choices.price}
        onChange={(range) => onChange({ price: range })}
      />
    ),
  };
  return [price, ...groups];
}

/** One filter in the strip. */
function FilterCell({ label, chosen, choices }: FilterGroup) {
  const buttonWords = (
    <>
      <span className="min-w-0">
        <span className={cellNameStyles}>{label}</span>{" "}
        <span
          className={`${cellChosenStyles} ${chosen === nothingChosen ? "" : "text-store-action"}`}
        >
          {chosen}
        </span>
      </span>
      <ChevronDown aria-hidden="true" className={arrowStyles} />
    </>
  );

  return (
    <div className={cellStyles}>
      <StoreFilterMenu label={label} buttonWords={buttonWords} buttonStyles={cellButtonStyles}>
        {choices}
      </StoreFilterMenu>
    </div>
  );
}
