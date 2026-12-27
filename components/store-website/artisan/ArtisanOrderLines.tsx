import { ProductImage } from "@/components/marketplace/ProductImage";
import { artisanDots } from "@/components/store-website/artisan/artisanStyles";
import { itemTotal } from "@/lib/cart";
import { productKey, shortOptionText, type OptionsByProduct } from "@/lib/checkout";
import { formatCedis } from "@/lib/format-price";
import type { ShopOrder } from "@/lib/types";

// What is ordered from an Artisan store (17.55), written like a handwritten
// order: each piece's photo and name, then dots that lead to its price.
//
// Used inside ArtisanCheckout, a Client Component.

type ArtisanOrderLinesProps = {
  order: ShopOrder;
  /** What the products' options are called. */
  productOptions: OptionsByProduct;
};

// ── Styles ───────────────────────────────────────────────────

const lineStyles = "flex items-center gap-4 sm:gap-5";
const photoStyles = "size-18! shrink-0 rounded-lg bg-store-band sm:size-22!";

// Phones: the name has a line to itself, and the dots lead from its details to
// the price. From 640px they lead from the name, and the details go below.
const wordsStyles =
  "grid min-w-0 flex-1 grid-cols-[minmax(0,auto)_minmax(0.75rem,1fr)_auto] items-baseline gap-x-2.5 gap-y-0.5";
const nameStyles =
  "font-heading text-lg leading-6 wrap-break-word max-sm:col-span-3 sm:text-xl sm:leading-7";
const detailStyles = "text-[15px] leading-6 text-foreground/75 sm:col-span-3 sm:row-start-2";
const dotsStyles = `border-b-2 ${artisanDots}`;
const priceStyles = "text-base font-semibold text-store-accent tabular-nums sm:text-[17px]";

export function ArtisanOrderLines({ order, productOptions }: ArtisanOrderLinesProps) {
  return (
    <ul role="list" className="mt-5 grid gap-5 lg:mt-7">
      {order.items.map((item) => {
        const optionText = shortOptionText(
          productOptions[productKey(order.shop.slug, item.productSlug)],
          item.variantName,
        );
        const details = [optionText, `Qty: ${item.quantity}`].filter((words) => words !== "");
        return (
          <li key={item.id} className={lineStyles}>
            <ProductImage src={item.imageSrc} alt="" sizes="88px" className={photoStyles} />
            <div className={wordsStyles}>
              <p className={nameStyles}>{item.productName}</p>
              <p className={detailStyles}>{details.join(" • ")}</p>
              <span aria-hidden="true" className={dotsStyles} />
              <p className={priceStyles}>{formatCedis(itemTotal(item))}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
