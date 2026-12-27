"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ImageOff } from "lucide-react";
import { useCart } from "@/components/cart/useCart";
import { AddToCartButton } from "@/components/marketplace/AddToCartButton";
import { discountPercentage } from "@/components/marketplace/DiscountBadge";
import { StoreWishlistButton } from "@/components/store-website/StoreWishlistButton";
import { formatCedis } from "@/lib/format-price";
import type { StoreProductCard } from "@/lib/types";

// A compact product card for the rows on a Tech homepage (17.34): the photo,
// the name, the price and one button. The shop's own pages use the fuller
// TechProductCard, with specifications.
//
//   "deal"   on the dark deals panel: the discount and a filled button
//   "plain"  bordered, with a quieter button
//
// Client Component: it uses the store's cart and wishlist, and swaps a photo
// that fails to load for an icon.

type TechSmallCardProps = {
  card: StoreProductCard;
  storeSlug: string;
  look: "deal" | "plain";
  /** Responsive `sizes` hint for the photo. */
  imageSizes: string;
};

// ── Styles ───────────────────────────────────────────────────

const cardStyles = "group relative flex h-full flex-col overflow-hidden rounded-lg bg-surface";
const plainCardStyles =
  `${cardStyles} border border-border transition-colors duration-150 hover:border-foreground/30`;

const photoFrameStyles = "relative aspect-square w-full overflow-hidden bg-store-band";
// Three across on tablets, a square photo would make the deals very tall.
const dealPhotoFrame = `${photoFrameStyles} md:max-lg:aspect-[4/3]`;
const photoStyles =
  "object-cover transition-transform duration-300 group-hover:scale-[1.04] " +
  "motion-reduce:transition-none motion-reduce:group-hover:scale-100";
const noPhotoStyles =
  "absolute inset-0 flex items-center justify-center text-muted-foreground";

const discountStyles =
  "absolute top-2 left-2 rounded-[5px] bg-store-action px-2 py-0.5 text-xs leading-5 " +
  "font-bold text-surface";
const wishlistStyles = "absolute top-1 right-1 z-10";
// The heart alone on a white disc, smaller than on the shop's own pages.
const heartStyles = "size-8! border-transparent! bg-surface/85! [&_svg]:size-4.5!";

const detailsStyles = "flex flex-1 flex-col p-2.5 lg:p-3";
const nameStyles =
  "line-clamp-2 text-sm leading-[1.1875rem] font-medium text-foreground transition-colors " +
  "duration-150 group-hover:text-store-action";
// The name's link covers the whole card; the buttons stand above it.
const nameLinkStyles = "after:absolute after:inset-0 after:-outline-offset-2";

// The price and the button stand at the bottom, so they line up in a row.
const buyingStyles = "mt-auto pt-1.5";
const priceStyles =
  "font-heading text-[15px] leading-6 font-bold tracking-[-0.02em] whitespace-nowrap " +
  "text-foreground";
const oldPriceStyles = "block text-[13px] leading-5 text-muted-foreground line-through";

const buttonStyles = "z-10 mt-2 h-9! px-1.5! text-[13px]!";
const chooseStyles =
  "relative z-10 mt-2 inline-flex h-9 w-full items-center justify-center rounded-control border " +
  "border-foreground/30 px-1.5 text-[13px] font-semibold whitespace-nowrap transition-colors " +
  "duration-150 before:absolute before:inset-x-0 before:-inset-y-1 hover:border-store-action " +
  "hover:bg-store-action hover:text-surface";

export function TechSmallCard({ card, storeSlug, look, imageSizes }: TechSmallCardProps) {
  const cart = useCart(storeSlug);
  // The photo that couldn't load, so an icon shows instead.
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const showPhoto = card.imageSrc !== undefined && card.imageSrc !== failedSrc;
  const isDeal = look === "deal";
  const discount = discountPercentage(card.originalPrice, card.price);
  const isDiscounted = card.originalPrice !== undefined && discount >= 1;

  return (
    <article className={isDeal ? cardStyles : plainCardStyles}>
      <div className={isDeal ? dealPhotoFrame : photoFrameStyles}>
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
          </div>
        )}

        {/* Seen only: the price below already says "was" to screen readers. */}
        {isDeal && isDiscounted && (
          <span aria-hidden="true" className={discountStyles}>
            {discount}% off
          </span>
        )}

        <div className={wishlistStyles}>
          <StoreWishlistButton
            storeSlug={storeSlug}
            productSlug={card.slug}
            productName={card.name}
            className={heartStyles}
          />
        </div>
      </div>

      <div className={detailsStyles}>
        <h3 className={nameStyles}>
          <Link href={card.href} className={nameLinkStyles}>
            {card.name}
          </Link>
        </h3>

        <div className={buyingStyles}>
          <p className={priceStyles}>
            {formatCedis(card.price)}
            {isDeal && isDiscounted && card.originalPrice !== undefined && (
              <span className={oldPriceStyles}>
                <span className="sr-only">, was </span>
                {formatCedis(card.originalPrice)}
              </span>
            )}
          </p>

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
              showIcon
              look={isDeal ? "solid" : "outline"}
              className={buttonStyles}
            />
          )}
        </div>
      </div>
    </article>
  );
}
