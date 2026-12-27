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
// Client Component: it uses the store's cart and wishlist, and swaps a photo
// that fails to load for an icon.

type TechProductCardProps = {
  card: CardData;
  storeSlug: string;
  /** Responsive `sizes` hint matching the grid's columns. */
  imageSizes: string;
  /** From 640px, the photo beside the words instead of above them: for a
      shop with only one or two products. */
  wide?: boolean;
};

// ── Styles ───────────────────────────────────────────────────

const cardStyles =
  "group relative flex h-full flex-col overflow-hidden rounded-xl border border-border " +
  "bg-surface transition-colors duration-150 hover:border-foreground/30";

const wideCardStyles = "sm:flex-row";

const photoFrameStyles = "relative aspect-square w-full overflow-hidden bg-store-band";
const widePhotoStyles = "sm:w-2/5 sm:shrink-0 sm:self-start";
const photoStyles =
  "object-cover transition-transform duration-300 group-hover:scale-[1.03] " +
  "motion-reduce:transition-none motion-reduce:group-hover:scale-100";
const noPhotoStyles =
  "absolute inset-0 flex flex-col items-center justify-center gap-1.5 text-xs " +
  "font-medium text-muted-foreground";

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

const chooseStyles =
  "relative z-10 mt-2.5 inline-flex h-10 w-full items-center justify-center rounded-control " +
  "border border-foreground/30 px-3 text-sm font-semibold whitespace-nowrap text-foreground " +
  "transition-colors duration-150 before:absolute before:inset-x-0 before:-inset-y-[3px] " +
  "hover:border-store-action hover:bg-store-action hover:text-surface";

export function TechProductCard({
  card,
  storeSlug,
  imageSizes,
  wide = false,
}: TechProductCardProps) {
  const cart = useCart(storeSlug);
  // The photo that couldn't load, so an icon shows instead.
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const showPhoto = card.imageSrc !== undefined && card.imageSrc !== failedSrc;
  const discount = discountPercentage(card.originalPrice, card.price);
  const specifications = card.specs ?? [];

  let chooseWords = "Choose options";
  if (card.sizeOptions !== undefined && card.sizeOptions.length > 0) {
    chooseWords = "Choose a size";
  }

  /** The class list, with its wide version added on a wide card. */
  function forWidth(styles: string, wideStyles: string): string {
    return wide ? `${styles} ${wideStyles}` : styles;
  }

  return (
    <article className={forWidth(cardStyles, wideCardStyles)}>
      <div className={forWidth(photoFrameStyles, widePhotoStyles)}>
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
          <div aria-hidden="true" className={noPhotoStyles}>
            <ImageOff className="size-7" />
            <span>No photo</span>
          </div>
        )}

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

          {card.hasOptions && !card.outOfStock ? (
            <Link
              href={card.href}
              aria-label={`${chooseWords}, ${card.name}`}
              className={chooseStyles}
            >
              {chooseWords}
            </Link>
          ) : (
            <AddToCartButton
              productName={card.name}
              onAdd={() => cart.addItem(card.cartItem)}
              disabled={card.outOfStock}
              look="outline"
              className="z-10 mt-2.5"
            />
          )}
        </div>
      </div>
    </article>
  );
}
