"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ImageOff } from "lucide-react";
import { useCart } from "@/components/cart/useCart";
import { AddToCartButton } from "@/components/marketplace/AddToCartButton";
import { ProductPrice } from "@/components/marketplace/ProductPrice";
import { StoreWishlistButton } from "@/components/store-website/StoreWishlistButton";
import { bottleLine, notesLine } from "@/lib/fragrance";
import type { StoreProductCard } from "@/lib/types";

// A product in a Fragrance store: the bottle on a white card, its name, what
// it is ("EDP · 100 ml"), its first scent notes, the price and "Add to bag".
// Products that are not perfume leave out the lines they have no answer for.
//
// Client Component: it adds to the bag and the saved products, and shows a
// stand-in when a photo fails.

type FragranceProductCardProps = {
  card: StoreProductCard;
  storeSlug: string;
  imageSizes: string;
};

// ── Styles ───────────────────────────────────────────────────

const cardStyles =
  "group relative flex h-full flex-col overflow-hidden rounded-control border " +
  "border-store-primary/12 bg-surface text-foreground transition-colors duration-150 " +
  "hover:border-store-primary/35 has-[a:focus-visible]:outline-2 " +
  "has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-store-accent";

const photoFrameStyles = "relative aspect-square w-full overflow-hidden bg-store-band";
const photoStyles =
  "object-cover transition-transform duration-500 group-hover:scale-[1.03] " +
  "motion-reduce:transition-none motion-reduce:group-hover:scale-100";
const noPhotoStyles =
  "absolute inset-0 grid place-content-center justify-items-center gap-1.5 text-xs " +
  "text-muted-foreground";
const heartPosition = "absolute top-2 right-2 z-10";

const wordsStyles = "flex flex-1 flex-col px-3 pt-3 pb-3 sm:px-3.5 sm:pb-3.5";
const nameStyles = "line-clamp-2 font-heading text-[17px] leading-[1.3] font-semibold";
// The whole card opens the product.
const nameLinkStyles = "after:absolute after:inset-0 focus-visible:outline-none";
const lineStyles = "mt-0.5 text-[13px] leading-5 text-muted-foreground";

// The price and the button stand at the bottom, so they line up along a row.
const priceStyles = "mt-auto pt-2.5 pb-3 [&>span:first-child]:text-base!";
const soldOutStyles = "-mt-2 pb-3 text-sm font-semibold text-error";

const bagButtonStyles = "z-10 h-11!";
const bagButtonColours = "bg-store-primary! hover:bg-store-primary-hover!";
const optionsStyles =
  "relative z-10 inline-flex h-11 w-full items-center justify-center rounded-control border " +
  "border-store-primary px-2 text-sm font-semibold whitespace-nowrap text-store-primary " +
  "transition-colors duration-150 hover:bg-store-primary hover:text-surface";

export function FragranceProductCard({ card, storeSlug, imageSizes }: FragranceProductCardProps) {
  const cart = useCart(storeSlug);
  const [failedSrc, setFailedSrc] = useState<string>();
  const showPhoto = card.imageSrc !== undefined && card.imageSrc !== failedSrc;
  const bottle = bottleLine(card);
  const notes = notesLine(card);

  return (
    <article className={cardStyles}>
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
        <div className={heartPosition}>
          <StoreWishlistButton
            storeSlug={storeSlug}
            productSlug={card.slug}
            productName={card.name}
          />
        </div>
      </div>

      <div className={wordsStyles}>
        <h3 className={nameStyles}>
          <Link href={card.href} className={nameLinkStyles}>
            {card.name}
          </Link>
        </h3>
        {bottle !== "" && <p className={lineStyles}>{bottle}</p>}
        {notes !== "" && <p className={lineStyles}>{notes}</p>}

        <ProductPrice
          currentPrice={card.price}
          originalPrice={card.originalPrice}
          className={priceStyles}
        />
        {card.outOfStock && <p className={soldOutStyles}>Out of stock</p>}

        {card.hasOptions && !card.outOfStock ? (
          <Link
            href={card.href}
            aria-label={`Choose options, ${card.name}`}
            className={optionsStyles}
          >
            Choose options
          </Link>
        ) : (
          <AddToCartButton
            productName={card.name}
            onAdd={() => cart.addItem(card.cartItem)}
            disabled={card.outOfStock}
            place="bag"
            className={card.outOfStock ? bagButtonStyles : `${bagButtonStyles} ${bagButtonColours}`}
          />
        )}
      </div>
    </article>
  );
}
