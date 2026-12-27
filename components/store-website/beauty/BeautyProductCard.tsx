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
import { nameWithoutSize } from "@/lib/store-catalog";
import type { StoreProductCard as CardData } from "@/lib/types";

// A product in a Beauty store (17.35): a square photo with the discount and
// the heart on it, then the name, the size, the price and "Add to bag".
//
//   open    straight on the page: every row and list
//   framed  on a white card: the offers, which stand on the store's colour
//
// Client Component: it adds to the bag and the saved products, and shows a
// stand-in when a photo fails.

type BeautyProductCardProps = {
  card: CardData;
  storeSlug: string;
  imageSizes: string;
  look?: "open" | "framed";
  /** "New" on the photo, for new arrivals. */
  isNew?: boolean;
};

// ── Styles ───────────────────────────────────────────────────

const cardStyles =
  "group relative flex h-full flex-col has-[a:focus-visible]:outline-2 " +
  "has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-store-primary";
const framedStyles =
  "rounded-xl bg-surface p-2 pb-3 has-[a:focus-visible]:outline-offset-2 " +
  "has-[a:focus-visible]:outline-surface";

const photoFrameStyles = "relative aspect-square w-full overflow-hidden rounded-xl bg-store-band";
const photoStyles =
  "object-cover transition-transform duration-500 group-hover:scale-[1.03] " +
  "motion-reduce:transition-none motion-reduce:group-hover:scale-100";
const noPhotoStyles =
  "absolute inset-0 grid place-content-center justify-items-center gap-1.5 text-xs " +
  "text-muted-foreground";

const labelStyles =
  "absolute top-2.5 left-2.5 rounded-[6px] px-2 py-1 text-xs leading-4 font-semibold lg:top-3 lg:left-3";
const discountColours = "bg-[#9b4a56] text-surface";
const newColours = "bg-store-band text-store-primary";
const heartPosition = "absolute top-2 right-2 z-10";

const wordsStyles = "flex flex-1 flex-col pt-3.5";
const nameStyles =
  "line-clamp-2 font-heading text-base leading-[1.35] font-semibold text-foreground lg:text-[17px]";
// The whole card opens the product.
const nameLinkStyles = "after:absolute after:inset-0 focus-visible:outline-none";
const sizeStyles = "mt-0.5 text-sm leading-5 text-muted-foreground";
// The price and the button stand at the bottom, so they line up along a row
// however long the names are.
const priceStyles =
  "mt-auto pt-2 pb-4 [&>span:first-child]:font-heading [&>span:first-child]:font-bold";
const soldOutStyles = "-mt-2 pb-4 text-sm font-semibold text-error";

const buttonStyles = "z-10 h-11!";
const optionsStyles =
  "relative z-10 inline-flex h-11 w-full items-center justify-center rounded-control " +
  "border border-store-primary px-3 text-sm font-semibold text-store-primary " +
  "transition-colors duration-150 hover:bg-store-primary hover:text-surface";

export function BeautyProductCard({
  card,
  storeSlug,
  imageSizes,
  look = "open",
  isNew = false,
}: BeautyProductCardProps) {
  const cart = useCart(storeSlug);
  const [failedSrc, setFailedSrc] = useState<string>();
  const showPhoto = card.imageSrc !== undefined && card.imageSrc !== failedSrc;
  const discount = discountPercentage(card.originalPrice, card.price);

  // What is known about it, e.g. "250ml" or its shades.
  const details = [card.unitLabel, card.colourOptions?.slice(0, 3).join(", ")].filter(Boolean);

  return (
    <article className={look === "framed" ? `${cardStyles} ${framedStyles}` : cardStyles}>
      <div data-photo className={photoFrameStyles}>
        {showPhoto && (
          <Image
            src={card.imageSrc ?? ""}
            alt=""
            fill
            sizes={imageSizes}
            onError={() => setFailedSrc(card.imageSrc)}
            className={photoStyles}
          />
        )}
        {!showPhoto && (
          <div aria-hidden="true" className={noPhotoStyles}>
            <ImageOff className="size-7 justify-self-center" />
            No photo
          </div>
        )}

        {discount >= 1 && (
          <span className={`${labelStyles} ${discountColours}`}>{discount}% off</span>
        )}
        {discount < 1 && isNew && <span className={`${labelStyles} ${newColours}`}>New</span>}

        <div className={heartPosition}>
          <StoreWishlistButton
            storeSlug={storeSlug}
            productSlug={card.slug}
            productName={card.name}
          />
        </div>
      </div>

      <div className={look === "framed" ? `${wordsStyles} px-1.5` : wordsStyles}>
        <h3 className={nameStyles}>
          <Link href={card.href} className={nameLinkStyles}>
            {nameWithoutSize(card.name)}
          </Link>
        </h3>
        {details.length > 0 && <p className={sizeStyles}>{details.join(" · ")}</p>}

        <ProductPrice
          currentPrice={card.price}
          originalPrice={card.originalPrice}
          priceColour="store-accent"
          className={priceStyles}
        />
        {card.outOfStock && <p className={soldOutStyles}>Out of stock</p>}

        {card.hasOptions && !card.outOfStock ? (
          <Link href={card.href} aria-label={`Choose options, ${card.name}`} className={optionsStyles}>
            Choose options
          </Link>
        ) : (
          <AddToCartButton
            productName={card.name}
            onAdd={() => cart.addItem(card.cartItem)}
            disabled={card.outOfStock}
            place="bag"
            className={buttonStyles}
          />
        )}
      </div>
    </article>
  );
}
