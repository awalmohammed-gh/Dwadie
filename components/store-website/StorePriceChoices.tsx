import { PriceRangeFilter } from "@/components/marketplace/PriceRangeFilter";
import { StorePriceSlider } from "@/components/store-website/StorePriceSlider";
import { highestShopPrice, type ShopChoices } from "@/lib/store-shop";
import type { StoreProductCard } from "@/lib/types";

// The price filter of a Tech, Artisan or Fresh shop: a slider, with a box for the
// lowest and the highest price under it.
//
// The slider and the boxes run in the browser.

type StorePriceChoicesProps = {
  /** Every product of the page, before the filters. */
  cards: StoreProductCard[];
  range: ShopChoices["price"];
  onChange: (range: ShopChoices["price"]) => void;
};

export function StorePriceChoices({ cards, range, onChange }: StorePriceChoicesProps) {
  return (
    <>
      <StorePriceSlider
        range={range}
        highest={highestShopPrice(cards)}
        onRangeChange={onChange}
        look="hollow"
      />
      <PriceRangeFilter range={range} onRangeChange={onChange} hideLabels className="mt-3 pb-1" />
    </>
  );
}
