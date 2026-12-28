"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ImageOff } from "lucide-react";
import { useCart } from "@/components/cart/useCart";
import { AddToCartButton } from "@/components/marketplace/AddToCartButton";
import { discountPercentage } from "@/components/marketplace/DiscountBadge";
import { ProductPrice } from "@/components/marketplace/ProductPrice";
import { StoreWishlistButton } from "@/components/store-website/StoreWishlistButton";
import { dotColourFor } from "@/lib/colour-names";
import type { StoreProductCard as CardData } from "@/lib/types";

// A product on a Boutique store: a photo with no box round it, then the name,
// the price, and the sizes and colours the shopper can buy.
//
// A product with sizes or colours has a "Choose options" button that opens
// its page. Any other has "Add to bag", which adds it straight away.
//
// Client Component: manages cart addition, wishlist heart and image fallback.

type BoutiqueProductCardProps = {
  card: CardData;
  storeSlug: string;
  imageSizes: string;
  /** "wide" is square until 1024px, for a row with few products and for the
      offers. "tall" is for the shop, search and the like (17.57): the name is
      in the serif font, and the heart has no circle. Defaults to "square". */
  photoShape?: PhotoShape;
};

type PhotoShape = "square" | "wide" | "tall";

// ── Styles ───────────────────────────────────────────────────

// Editorial borderless card column with keyboard focus ring around the card.
const cardStyles =
  "group relative flex h-full flex-col " +
  "has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 " +
  "has-[a:focus-visible]:outline-store-action";

// The photo's frame, as wide as the card. A tall photo is cropped towards its
// top, so nobody's head is cut off.
const frameStyles = "relative w-full overflow-hidden rounded-sm bg-store-band";
const frameShapes: Record<PhotoShape, string> = {
  square: "aspect-square",
  wide: "aspect-square lg:aspect-5/4",
  tall: "aspect-4/5",
};

const photoStyles =
  "object-cover object-[50%_22%] transition-transform duration-500 group-hover:scale-[1.03] " +
  "motion-reduce:transition-none motion-reduce:group-hover:scale-100";

const fallbackStyles =
  "absolute inset-0 flex flex-col items-center justify-center gap-1.5 " +
  "text-xs text-muted-foreground";

const heartPositionStyles = "absolute top-2 right-2 z-10";
const discountStyles =
  "absolute top-2 left-2 rounded-xs bg-store-action font-semibold text-surface tabular-nums";
const smallDiscountStyles = "px-1.5 text-xs leading-5";
const largeDiscountStyles = "px-2.5 text-xs leading-7 tracking-[0.02em]";

// Under the photo. It takes the space left over, so the buttons in a row
// line up.
const detailsStyles = "flex flex-1 flex-col pt-2.5";

const titleStyles = "line-clamp-2 font-semibold text-foreground";
const plainTitleStyles = "font-sans text-sm leading-5 xl:text-[15px]";
const serifTitleStyles = "font-heading text-base leading-5.5 tracking-[-0.01em] sm:text-[17px]";

// "Sizes: S, M, L": only the ones that can be bought. A product without a
// choice of sizes shows what the vendor said, e.g. "One size".
const sizesStyles = "text-[13px] leading-5 text-muted-foreground";

const stretchedLinkStyles =
  "after:absolute after:inset-0 focus-visible:outline-none";

// Available colour variation swatches/labels when present.
const coloursRowStyles = "mt-2 flex flex-wrap items-center gap-1.5";
const colourChipStyles =
  "inline-flex items-center gap-1 rounded-full border border-border " +
  "bg-surface px-2 py-0.5 text-[11px] text-muted-foreground";
const colourDotStyles = "size-2.5 rounded-full border border-border";

const outOfStockTextStyles =
  "mt-1 text-xs font-medium tracking-wide text-error uppercase";

const actionRowStyles = "mt-auto pt-2.5";

// The same height and shape as "Add to bag": 40px, with a 44px tap area.
const chooseStyles =
  "relative z-10 inline-flex h-10 w-full items-center justify-center rounded-control bg-store-action " +
  "px-3 text-sm font-semibold whitespace-nowrap text-surface transition-colors duration-150 " +
  "before:absolute before:inset-x-0 before:-inset-y-0.5 hover:bg-store-action-hover";

/** The vendor's own answer about the size, e.g. "One size". */
function sizeAnswer({ details = [] }: CardData): string | undefined {
  return details.find(({ name }) => name.trim().toLowerCase() === "size")?.value;
}

export function BoutiqueProductCard({
  card,
  storeSlug,
  imageSizes,
  photoShape = "square",
}: BoutiqueProductCardProps) {
  const cart = useCart(storeSlug);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const showPhoto = card.imageSrc !== undefined && card.imageSrc !== failedSrc;
  const isTall = photoShape === "tall";
  const discount = discountPercentage(card.originalPrice, card.price);

  const sizes = card.sizeOptions ?? [];
  let sizesText = sizeAnswer(card);
  if (sizes.length > 0) {
    sizesText = `${sizes.length === 1 ? "Size" : "Sizes"}: ${sizes.join(", ")}`;
  }

  return (
    <article className={cardStyles}>
      <div className={`${frameStyles} ${frameShapes[photoShape]}`}>
        {showPhoto ? (
          <Image
            src={card.imageSrc ?? ""}
            alt=""
            fill
            sizes={imageSizes}
            onError={() => setFailedSrc(card.imageSrc ?? null)}
            className={photoStyles}
          />
        ) : (
          <div aria-hidden="true" className={fallbackStyles}>
            <ImageOff className="size-7" />
            <span>No photo</span>
          </div>
        )}

        {/* Screen readers hear both prices below. */}
        {discount >= 1 && (
          <span
            aria-hidden="true"
            className={`${discountStyles} ${isTall ? largeDiscountStyles : smallDiscountStyles}`}
          >
            {isTall ? `${discount}% OFF` : `-${discount}%`}
          </span>
        )}

        <div className={heartPositionStyles}>
          <StoreWishlistButton
            storeSlug={storeSlug}
            productSlug={card.slug}
            productName={card.name}
            size={isTall ? "outline" : "small"}
          />
        </div>
      </div>

      <div className={detailsStyles}>
        <h3 className={`${titleStyles} ${isTall ? serifTitleStyles : plainTitleStyles}`}>
          <Link href={card.href} className={stretchedLinkStyles}>
            {card.name}
          </Link>
        </h3>

        <ProductPrice
          currentPrice={card.price}
          originalPrice={card.originalPrice}
          priceColour={isTall && discount < 1 ? "foreground" : "store-accent"}
          className="mt-0.5"
        />

        {sizesText !== undefined && <p className={sizesStyles}>{sizesText}</p>}

        {card.outOfStock && (
          <p className={outOfStockTextStyles}>Out of stock</p>
        )}

        {card.colourOptions !== undefined && card.colourOptions.length > 0 && (
          <ul
            aria-label="Available colours"
            className={coloursRowStyles}
          >
            {card.colourOptions.slice(0, 4).map((colour) => {
              const swatchHex = dotColourFor(colour);
              return (
                <li key={colour} className={colourChipStyles}>
                  {swatchHex !== undefined && (
                    <span
                      aria-hidden="true"
                      style={{ backgroundColor: swatchHex }}
                      className={colourDotStyles}
                    />
                  )}
                  <span>{colour}</span>
                </li>
              );
            })}
          </ul>
        )}

        <div className={actionRowStyles}>
          {card.hasOptions && !card.outOfStock ? (
            <Link
              href={card.href}
              aria-label={`Choose options, ${card.name}`}
              className={chooseStyles}
            >
              Choose options
            </Link>
          ) : (
            <AddToCartButton
              productName={card.name}
              onAdd={() => cart.addItem(card.cartItem)}
              disabled={card.outOfStock}
              showIcon={false}
              place="bag"
              className="z-10"
            />
          )}
        </div>
      </div>
    </article>
  );
}
