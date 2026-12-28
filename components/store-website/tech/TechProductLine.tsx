import type { ReactNode } from "react";
import Link from "next/link";
import { discountPercentage } from "@/components/marketplace/DiscountBadge";
import { ProductPrice } from "@/components/marketplace/ProductPrice";
import { StoreWishlistButton } from "@/components/store-website/StoreWishlistButton";
import { TechBuyButton } from "@/components/store-website/tech/TechBuyButton";
import { TechProductPhoto } from "@/components/store-website/tech/TechProductPhoto";
import { detailText, notStated } from "@/lib/store-details";
import type { StoreProductCard } from "@/lib/types";

// One product to a line in a Tech shop's list view (17.58): the photo, the name,
// its details in columns that line up with the lines above and below, then the
// price and the button.
//
//   phones       the photo and the name, the details under them
//   from 768px   the details beside the photo, under the name
//   from 1024px  the details have a column of their own
//   from 1280px  everything on one line
//
// No state of its own: the photo, the heart and the button run in the browser.

type TechProductLineProps = {
  card: StoreProductCard;
  storeSlug: string;
  /** The details every line shows, e.g. ["Storage", "Condition"]. */
  detailNames: string[];
  /** Under the name, e.g. the "Compare" box. */
  children?: ReactNode;
};

// ── Styles ───────────────────────────────────────────────────

const lineStyles =
  "group relative grid grid-cols-[6.5rem_minmax(0,1fr)] gap-x-4 gap-y-3 py-5 " +
  "md:grid-cols-[9rem_minmax(0,1fr)_11rem] md:gap-x-6 " +
  "lg:grid-cols-[9rem_minmax(0,1fr)_minmax(0,1.3fr)_11rem] lg:items-center lg:py-6 " +
  "xl:grid-cols-[9rem_minmax(0,1fr)_minmax(0,1.9fr)_11rem]";

const photoFrameStyles =
  "relative aspect-square w-full self-start overflow-hidden rounded-lg bg-store-band " +
  "md:row-span-2 lg:row-span-1";
const discountStyles =
  "absolute top-2 left-2 rounded-[5px] bg-store-action px-1.5 py-0.5 text-xs leading-4 " +
  "font-bold text-surface";

const nameStyles =
  "font-heading text-base leading-6 font-bold wrap-break-word transition-colors duration-150 " +
  "group-hover:text-store-action lg:text-lg";
// The name's link covers the whole line; the buttons stand above it.
const nameLinkStyles = "after:absolute after:inset-0 after:-outline-offset-2";

const detailsStyles =
  "grid grid-cols-2 gap-x-4 gap-y-2 max-md:col-span-2 md:col-start-2 lg:col-start-3 " +
  "xl:auto-cols-fr xl:grid-flow-col xl:grid-cols-none";
const detailNameStyles = "text-[13px] leading-5 text-muted-foreground";
const detailValueStyles = "text-[15px] leading-5.5 font-medium wrap-break-word";
const notStatedStyles = "text-[15px] leading-5.5 text-muted-foreground";

const buyingStyles =
  "max-md:col-span-2 md:col-start-3 md:row-span-2 md:row-start-1 lg:col-start-4 lg:row-span-1";
const priceStyles =
  "[&>span:first-child]:font-heading [&>span:first-child]:text-lg [&>span:first-child]:font-bold";
const outOfStockStyles = "text-[13px] leading-5 font-semibold text-error";

export function TechProductLine({ card, storeSlug, detailNames, children }: TechProductLineProps) {
  const discount = discountPercentage(card.originalPrice, card.price);
  return (
    <article className={lineStyles}>
      <div className={photoFrameStyles}>
        <TechProductPhoto card={card} imageSizes="144px" />
        {/* Seen only: the price already says "was" to screen readers. */}
        {discount >= 1 && (
          <span aria-hidden="true" className={discountStyles}>
            {discount}% off
          </span>
        )}
      </div>

      <div>
        <h3 className={nameStyles}>
          <Link href={card.href} className={nameLinkStyles}>
            {card.name}
          </Link>
        </h3>
        {children}
      </div>

      {detailNames.length > 0 && (
        <dl className={detailsStyles}>
          {detailNames.map((name) => {
            const value = detailText(card, name);
            return (
              <div key={name}>
                <dt className={detailNameStyles}>{name}</dt>
                <dd className={value === notStated ? notStatedStyles : detailValueStyles}>
                  {value}
                </dd>
              </div>
            );
          })}
        </dl>
      )}

      <div className={buyingStyles}>
        <ProductPrice
          currentPrice={card.price}
          originalPrice={card.originalPrice}
          className={priceStyles}
        />
        {card.outOfStock && <p className={outOfStockStyles}>Out of stock</p>}
        <div className="mt-2.5 flex items-center gap-2">
          <TechBuyButton card={card} storeSlug={storeSlug} look="solid" />
          <div className="relative z-10 shrink-0">
            <StoreWishlistButton
              storeSlug={storeSlug}
              productSlug={card.slug}
              productName={card.name}
            />
          </div>
        </div>
      </div>
    </article>
  );
}
