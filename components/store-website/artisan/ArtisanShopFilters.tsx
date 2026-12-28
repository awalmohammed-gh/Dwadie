"use client";

import { ChevronDown } from "lucide-react";
import { FilterCheckbox } from "@/components/marketplace/FilterCheckbox";
import { StoreFilterMenu } from "@/components/store-website/StoreFilterMenu";
import { StorePriceChoices } from "@/components/store-website/StorePriceChoices";
import { artisanDots } from "@/components/store-website/artisan/artisanStyles";
import {
  changedList,
  hasSeveralPrices,
  listFilters,
  tickFilters,
  type ListFilter,
  type ShopChoices,
} from "@/lib/store-shop";
import type { StoreProductCard } from "@/lib/types";

// The filters of an Artisan shop (17.60). What the products are made of is
// always in view, as buttons to press. Price, size and colour open under their
// own button, and "In stock" and "On sale" are boxes to tick.
//
//   "materials"  from 768px, a row of its own above the products
//   "others"     from 768px, beside the sorting
//   "sheet"      on phones, all of them one under the other in the "Filters" sheet
//
// A filter shows only when it has something to choose.
//
// Client Component: ArtisanShop keeps what is chosen.

type ArtisanShopFiltersProps = {
  /** Every product of the page, before the filters. */
  cards: StoreProductCard[];
  choices: ShopChoices;
  onChange: (changed: Partial<ShopChoices>) => void;
  look: "materials" | "others" | "sheet";
};

// ── Styles ───────────────────────────────────────────────────

const materialRowStyles =
  `flex items-baseline gap-5 border-b-2 pb-5 ${artisanDots} max-md:hidden`;
const materialNameStyles = "font-heading text-lg leading-6 font-semibold";
const othersStyles = "flex flex-wrap items-center gap-x-1 max-md:hidden";

const materialsStyles = "flex flex-wrap gap-2";
const materialStyles =
  "inline-flex min-h-11 items-center rounded-lg border border-foreground/25 bg-surface px-4 " +
  "text-[15px] font-medium transition-colors duration-150 hover:border-store-action " +
  "aria-pressed:border-store-action aria-pressed:bg-store-action aria-pressed:text-surface";

const menuButtonStyles =
  "group inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-[15px] font-medium " +
  "transition-colors duration-150 hover:bg-store-band aria-expanded:bg-store-band";
const countStyles =
  "grid size-5 place-items-center rounded-full bg-store-action text-xs font-semibold text-surface";
const arrowStyles =
  "size-4 text-muted-foreground transition-transform duration-150 group-aria-expanded:rotate-180";
const tickBesideStyles = "mx-3";

const sheetGroupStyles = "border-b border-border py-4 last:border-b-0";
const sheetHeadingStyles = "mb-2.5 font-heading text-lg leading-6 font-semibold";

export function ArtisanShopFilters({ cards, choices, onChange, look }: ArtisanShopFiltersProps) {
  const lists = listFilters(cards, choices, ["material"]);
  const materials = lists.find(({ label }) => label === "Material");
  const otherLists = lists.filter((list) => list !== materials);
  const hasPrices = hasSeveralPrices(cards);
  const priceCount = choices.price.min === undefined && choices.price.max === undefined ? 0 : 1;

  function changeList({ chosen, changeTo }: ListFilter, choice: string, isChosen: boolean) {
    onChange(changeTo(changedList(chosen, choice, isChosen)));
  }

  const materialButtons = materials !== undefined && (
    <div role="group" aria-label="Material" className={materialsStyles}>
      {materials.all.map((material) => {
        const isChosen = materials.chosen.includes(material);
        return (
          <button
            key={material}
            type="button"
            aria-pressed={isChosen}
            onClick={() => changeList(materials, material, !isChosen)}
            className={materialStyles}
          >
            {material}
          </button>
        );
      })}
    </div>
  );

  const priceChoices = (
    <StorePriceChoices
      cards={cards}
      range={choices.price}
      onChange={(price) => onChange({ price })}
    />
  );

  const menus = [
    ...(hasPrices ? [{ label: "Price", count: priceCount, content: priceChoices }] : []),
    ...otherLists.map((list) => ({
      label: list.label,
      count: list.chosen.length,
      content: list.all.map((choice) => (
        <FilterCheckbox
          key={choice}
          label={choice}
          checked={list.chosen.includes(choice)}
          onChange={(event) => changeList(list, choice, event.target.checked)}
        />
      )),
    })),
  ];

  const ticks = tickFilters(cards, choices).map(({ label, isOn, changeTo }) => (
    <FilterCheckbox
      key={label}
      label={label}
      checked={isOn}
      onChange={(event) => onChange(changeTo(event.target.checked))}
      className={look === "others" ? tickBesideStyles : undefined}
    />
  ));

  if (look === "materials") {
    return (
      materialButtons && (
        <div className={materialRowStyles}>
          <span aria-hidden="true" className={materialNameStyles}>
            Material
          </span>
          {materialButtons}
        </div>
      )
    );
  }

  if (look === "others") {
    return (
      <div role="group" aria-label="More filters" className={othersStyles}>
        {menus.map(({ label, count, content }) => (
          <StoreFilterMenu
            key={label}
            label={label}
            buttonStyles={menuButtonStyles}
            buttonWords={
              <>
                {label}
                {count > 0 && (
                  <span className={countStyles}>
                    {count}
                    <span className="sr-only"> chosen</span>
                  </span>
                )}
                <ChevronDown aria-hidden="true" className={arrowStyles} />
              </>
            }
          >
            {content}
          </StoreFilterMenu>
        ))}
        {ticks}
      </div>
    );
  }

  return (
    <>
      {materialButtons && (
        <div className={sheetGroupStyles}>
          <h3 className={sheetHeadingStyles}>Material</h3>
          {materialButtons}
        </div>
      )}
      {menus.map(({ label, content }) => (
        <section key={label} aria-label={label} className={sheetGroupStyles}>
          <h3 className={sheetHeadingStyles}>{label}</h3>
          {content}
        </section>
      ))}
      {ticks.length > 0 && <div className="py-2">{ticks}</div>}
    </>
  );
}
