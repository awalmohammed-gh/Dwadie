"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ImageOff } from "lucide-react";
import { useCart } from "@/components/cart/useCart";
import { AddToCartButton } from "@/components/marketplace/AddToCartButton";
import { DiscountBadge } from "@/components/marketplace/DiscountBadge";
import { ProductAvailability } from "@/components/marketplace/ProductAvailability";
import { ProductPrice } from "@/components/marketplace/ProductPrice";
import { StoreWishlistButton } from "@/components/store-website/StoreWishlistButton";
import type { StoreLayoutStyle, StoreProductCard as CardData } from "@/lib/types";

// One product on a store's website (16.18): its photo, name, price and a
// button, in a white card. The card follows the store's layout style
// (16.3): the photo's shape (tall, square or wide) and whether the photo
// fills its frame or shows the whole item on white.
//
//   photo      the whole card opens the product's page (its name's link
//              stretches over the card), with the wishlist heart (16.27)
//              in the top right and a discount tag in the top left
//   name       15px serif, 17px from 1024px, at most two lines (16.49)
//   price      the approved ProductPrice (4.12) in the store's accent
//              colour, "Out of stock" when so
//   button     the approved AddToCartButton (4.14), words only; a product with sizes
//              or colours has "Choose options" instead, which opens its
//              page so the shopper picks one first (SV9)
//
// Client Component: it adds to this store's cart and remembers a photo
// that failed to load.

type StoreProductCardProps = {
  card: CardData;
  storeSlug: string;
  /** The store's layout style: photo shape and fit. */
  layoutStyle: StoreLayoutStyle;
  /** How wide the photo is shown, so a small enough file loads. */
  imageSizes: string;
};

// ── Styles ───────────────────────────────────────────────────

// White card, 1px border, 12px corners, no shadow (VS18). relative: the
// name's link stretches over it. The border darkens on hover, and the
// keyboard focus ring goes round the whole card.
const cardStyles =
  "relative flex h-full flex-col overflow-hidden rounded-xl border border-border " +
  "bg-surface transition-colors duration-150 hover:border-input " +
  "has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 " +
  "has-[a:focus-visible]:outline-store-primary";

// The photo's frame, by the layout style's shape.
const photoShapes: Record<StoreLayoutStyle["productPhotoShape"], string> = {
  tall: "aspect-[4/5]",
  square: "aspect-square",
  wide: "aspect-[4/3]",
};

// The frame's background and the photo's fit, by the layout style's fit:
// "fill" crops the photo to fill the frame on deeper cream while it loads;
// "whole-item" shows all of it, 16px in from the edges, on white.
const frameFits: Record<StoreLayoutStyle["productPhotoFit"], string> = {
  fill: "bg-store-band",
  "whole-item": "bg-surface",
};
const photoFits: Record<StoreLayoutStyle["productPhotoFit"], string> = {
  fill: "object-cover",
  "whole-item": "object-contain p-4",
};

// The frame itself: as wide as the card.
const frameStyles = "relative w-full overflow-hidden";

// The stand-in when there is no photo or it fails: an icon and words.
const fallbackStyles =
  "absolute inset-0 flex flex-col items-center justify-center gap-1 " +
  "text-xs text-muted-foreground";

// The heart's place: the top right of the photo, 8px in, above the
// stretched link. A wrapper rather than classes on the heart itself: the
// heart button is relative (for its tap area), and an "absolute" class
// added to it would fight that and lose.
const heartPosition = "absolute top-2 right-2 z-10";

// The words under the photo: 12px padding (16px from 1024px).
const bodyStyles = "flex flex-1 flex-col p-3 lg:p-4";

// The name: 15px serif, 17px from 1024px, at most two lines.
const nameStyles =
  "line-clamp-2 font-heading text-[15px] leading-5 font-medium text-foreground " +
  "lg:text-[17px] lg:leading-6";

// The name's link stretches over the whole card, so a tap anywhere
// opens the product. The card shows the focus ring instead.
const nameLinkStyles = "after:absolute after:inset-0 focus-visible:outline-none";

// The button sits at the bottom, at least 12px below the price.
const buttonAreaStyles = "mt-auto pt-3";

// "Choose options": the same size as the add button, outlined in the
// store's colour. z-10 keeps it above the stretched link.
const optionsLinkStyles =
  "relative z-10 inline-flex h-10 w-full items-center justify-center rounded-control " +
  "border border-store-primary px-3 text-sm font-semibold text-store-primary " +
  "transition-colors duration-150 hover:bg-store-primary-soft";

export function StoreProductCard({
  card,
  storeSlug,
  layoutStyle,
  imageSizes,
}: StoreProductCardProps) {
  const cart = useCart(storeSlug);

  // The photo address that failed, so a new photo is tried again.
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const showPhoto = card.imageSrc !== undefined && card.imageSrc !== failedSrc;

  const frameClasses = [
    frameStyles,
    photoShapes[layoutStyle.productPhotoShape],
    frameFits[layoutStyle.productPhotoFit],
  ].join(" ");

  // The stock label shows only "Out of stock": stock isn't counted.
  let stockCount: number | undefined;
  if (card.outOfStock) {
    stockCount = 0;
  }

  return (
    <article className={cardStyles}>
      <div className={frameClasses}>
        {/* Skipped by screen readers: the name is read just after. */}
        {showPhoto && (
          <Image
            src={card.imageSrc ?? ""}
            alt=""
            fill
            sizes={imageSizes}
            onError={() => setFailedSrc(card.imageSrc ?? null)}
            className={photoFits[layoutStyle.productPhotoFit]}
          />
        )}
        {!showPhoto && (
          <div aria-hidden="true" className={fallbackStyles}>
            <ImageOff className="size-8" />
            <span>No photo</span>
          </div>
        )}

        {/* Hidden from screen readers: the price already says "was". */}
        <div aria-hidden="true">
          <DiscountBadge originalPrice={card.originalPrice} currentPrice={card.price} />
        </div>

        <div className={heartPosition}>
          <StoreWishlistButton
            storeSlug={storeSlug}
            productSlug={card.slug}
            productName={card.name}
          />
        </div>
      </div>

      <div className={bodyStyles}>
        <h3 className={nameStyles}>
          <Link href={card.href} className={nameLinkStyles}>
            {card.name}
          </Link>
        </h3>

        <ProductPrice
          currentPrice={card.price}
          originalPrice={card.originalPrice}
          priceColour="store-accent"
          className="mt-2"
        />
        <ProductAvailability stockCount={stockCount} className="mt-1" />

        <div className={buttonAreaStyles}>
          {card.hasOptions && !card.outOfStock && (
            <Link
              href={card.href}
              aria-label={`Choose options, ${card.name}`}
              className={optionsLinkStyles}
            >
              Choose options
            </Link>
          )}
          {(!card.hasOptions || card.outOfStock) && (
            <AddToCartButton
              productName={card.name}
              onAdd={() => cart.addItem(card.cartItem)}
              disabled={card.outOfStock}
              showIcon={false}
              className="z-10"
            />
          )}
        </div>
      </div>
    </article>
  );
}
