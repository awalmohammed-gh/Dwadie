import type { ReactNode } from "react";
import Link from "next/link";
import { discountPercentage } from "@/components/marketplace/DiscountBadge";
import { ProductPrice } from "@/components/marketplace/ProductPrice";
import { StoreWishlistButton } from "@/components/store-website/StoreWishlistButton";
import { TechBuyButton } from "@/components/store-website/tech/TechBuyButton";
import { TechProductPhoto } from "@/components/store-website/tech/TechProductPhoto";
import type { StoreProductCard as CardData } from "@/lib/types";

// A product on a Tech store (17.33): a bordered card in the shop's
// grid (StoreProductGrid). A square photo, the name, up to three
// specifications taken from the vendor's description, the price and a button.
//
// Specifications are never cut short with dots, because half a specification
// is no use: they take a second line, and phones show two of them, not three.
//
// "In stock" is not repeated on every product. Only "Out of stock" shows.
//
// No state of its own: the photo, the heart and the button run in the browser.

type TechProductCardProps = {
  card: CardData;
  storeSlug: string;
  /** Responsive `sizes` hint matching the grid's columns. */
  imageSizes: string;
  /** From 640px, the photo beside the words instead of above them: for a
      shop with only one or two products. */
  wide?: boolean;
  /** Under the button, e.g. the shop's "Compare" box (17.58). */
  children?: ReactNode;
};

// ── Styles ───────────────────────────────────────────────────

const cardStyles =
  "group relative flex h-full flex-col overflow-hidden rounded-xl border border-border " +
  "bg-surface transition-colors duration-150 hover:border-foreground/30";

const wideCardStyles = "sm:flex-row";

const photoFrameStyles = "relative aspect-square w-full overflow-hidden bg-store-band";
const widePhotoStyles = "sm:w-2/5 sm:shrink-0 sm:self-start";
const photoStyles =
  "transition-transform duration-300 group-hover:scale-[1.03] " +
  "motion-reduce:transition-none motion-reduce:group-hover:scale-100";

const discountStyles =
  "absolute top-2.5 left-2.5 rounded-[5px] bg-store-action px-2 py-1 text-xs leading-4 " +
  "font-bold text-surface";
const wishlistStyles = "absolute top-2 right-2 z-10";

const detailsStyles = "flex flex-1 flex-col p-3 sm:p-4";
const wideDetailsStyles = "sm:justify-center sm:p-6 lg:p-8";

const nameStyles =
  "line-clamp-2 font-heading text-[15px] leading-5 font-bold text-foreground " +
  "transition-colors duration-150 group-hover:text-store-action lg:text-base lg:leading-6";
// The name's link covers the whole card; the buttons stand above it.
const nameLinkStyles = "after:absolute after:inset-0 after:-outline-offset-2";

const specificationsStyles =
  "mt-1.5 flex flex-col gap-1 text-[13px] leading-[1.125rem] text-muted-foreground";
const thirdSpecification = "max-sm:hidden";

// The price and the button stand at the bottom, so they line up in a row.
const buyingStyles = "mt-auto pt-3";
const wideBuyingStyles = "sm:mt-2 sm:max-w-72";
const outOfStockStyles = "text-[13px] leading-5 font-semibold text-error";

export function TechProductCard({
  card,
  storeSlug,
  imageSizes,
  wide = false,
  children,
}: TechProductCardProps) {
  const discount = discountPercentage(card.originalPrice, card.price);
  const specifications = card.specs ?? [];

  /** The class list, with its wide version added on a wide card. */
  function forWidth(styles: string, wideStyles: string): string {
    return wide ? `${styles} ${wideStyles}` : styles;
  }

  return (
    <article className={forWidth(cardStyles, wideCardStyles)}>
      <div className={forWidth(photoFrameStyles, widePhotoStyles)}>
        <TechProductPhoto card={card} imageSizes={imageSizes} className={photoStyles} />

        {/* Seen only: the price below already says "was" to screen readers. */}
        {discount >= 1 && (
          <span aria-hidden="true" className={discountStyles}>
            {discount}% off
          </span>
        )}

        <div className={wishlistStyles}>
          <StoreWishlistButton
            storeSlug={storeSlug}
            productSlug={card.slug}
            productName={card.name}
          />
        </div>
      </div>

      <div className={forWidth(detailsStyles, wideDetailsStyles)}>
        <h3 className={nameStyles}>
          <Link href={card.href} className={nameLinkStyles}>
            {card.name}
          </Link>
        </h3>

        {specifications.length > 0 && (
          <ul aria-label="Key specifications" className={specificationsStyles}>
            {specifications.map((specification, index) => (
              <li key={specification} className={index === 2 ? thirdSpecification : undefined}>
                {specification}
              </li>
            ))}
          </ul>
        )}

        <div className={forWidth(buyingStyles, wideBuyingStyles)}>
          <ProductPrice
            currentPrice={card.price}
            originalPrice={card.originalPrice}
            className="[&>span:first-child]:font-heading [&>span:first-child]:font-bold"
          />
          {card.outOfStock && <p className={outOfStockStyles}>Out of stock</p>}

          <TechBuyButton card={card} storeSlug={storeSlug} className="mt-2.5" />
          {children}
        </div>
      </div>
    </article>
  );
}
