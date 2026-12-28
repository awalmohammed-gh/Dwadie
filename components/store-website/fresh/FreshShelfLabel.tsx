import { discountPercentage } from "@/components/marketplace/DiscountBadge";
import { formatCedis } from "@/lib/format-price";
import type { StoreProductCard } from "@/lib/types";

// The price label under a product, as on the edge of a supermarket's shelf
// (17.61): the price, the size of the pack, and what that works out to per kilo
// or litre (lib/unit-price.ts). An offer has a label in the store's second
// colour, with the old price and how much is off.
//
// The size and the price per kilo show only when the vendor gave a clear size.
//
// Server Component: no state.

type FreshShelfLabelProps = { card: StoreProductCard };

// ── Styles ───────────────────────────────────────────────────

// The thick line at the top is the edge of the shelf. The label is as wide as the
// card and as tall as the tallest one in its row, and its words line up with the
// photo.
const labelStyles =
  "flex-1 border-t-[3px] px-1.5 py-2 tabular-nums sm:px-2 " +
  "data-[look=usual]:border-store-primary data-[look=usual]:bg-store-band " +
  "data-[look=offer]:border-store-accent data-[look=offer]:bg-store-accent " +
  "data-[look=offer]:text-surface";
// One under the other on a narrow card, side by side on a wide one.
const rowStyles =
  "flex flex-col gap-y-0.5 " +
  "@min-[17rem]:flex-row @min-[17rem]:items-start @min-[17rem]:justify-between @min-[17rem]:gap-x-3";
const priceStyles =
  "block font-heading text-lg leading-6 font-extrabold tracking-tight whitespace-nowrap lg:text-xl";
const offerStyles = "flex flex-wrap gap-x-2 text-[13px] leading-4.5";
const sizeStyles = "text-[13px] leading-4.5 @min-[17rem]:pt-1 @min-[17rem]:text-right";

export function FreshShelfLabel({ card }: FreshShelfLabelProps) {
  const { price, originalPrice, unitLabel, unitPrice } = card;
  const discount = discountPercentage(originalPrice, price);
  const isOffer = discount >= 1;

  return (
    <div data-look={isOffer ? "offer" : "usual"} className={labelStyles}>
      <div className={rowStyles}>
        <p>
          <span className={priceStyles}>{formatCedis(price)}</span>
          {isOffer && originalPrice !== undefined && (
            <span className={offerStyles}>
              <span className="line-through">
                <span className="sr-only">, was </span>
                {formatCedis(originalPrice)}
              </span>
              <span className="font-bold">{discount}% off</span>
            </span>
          )}
        </p>
        {unitLabel !== undefined && (
          <p className={sizeStyles}>
            <span className="block font-bold">{unitLabel}</span>
            {unitPrice !== undefined && <span className="block">{unitPrice}</span>}
          </p>
        )}
      </div>
    </div>
  );
}
