"use client";

import Link from "next/link";
import { discountPercentage } from "@/components/marketplace/DiscountBadge";
import { ProductPrice } from "@/components/marketplace/ProductPrice";
import { StoreBuyButton } from "@/components/store-website/StoreBuyButton";
import { StoreProductPhoto } from "@/components/store-website/StoreProductPhoto";
import { StoreWishlistButton } from "@/components/store-website/StoreWishlistButton";
import { pieceFacts } from "@/lib/store-details";
import type { StoreProductCard } from "@/lib/types";

// A product on an Artisan store's homepage (17.59) and shop pages (17.60): a
// large clear photo with no box round it, then its name, what it is made of and
// its size, the price and a button.
//
// Material and size are the vendor's own answers. A product without them shows
// neither.
//
// Client Component: the wishlist and the cart run in the browser.

type ArtisanProductCardProps = {
  card: StoreProductCard;
  storeSlug: string;
  /** How wide the photo is shown, for the browser to pick a file size. */
  imageSizes: string;
};

// ── Styles ───────────────────────────────────────────────────

// Keyboard focus shows round the whole card, because its link covers it all.
const cardStyles =
  "group relative flex h-full flex-col rounded-lg " +
  "has-[a.card-link:focus-visible]:outline-2 has-[a.card-link:focus-visible]:outline-offset-4 " +
  "has-[a.card-link:focus-visible]:outline-store-action";

const frameStyles = "relative aspect-square overflow-hidden rounded-lg bg-store-band";
const photoStyles =
  "transition-transform duration-500 group-hover:scale-[1.03] " +
  "motion-reduce:transition-none motion-reduce:group-hover:scale-100";
const discountStyles =
  "absolute top-0 left-0 rounded-br-lg bg-store-accent px-2.5 py-1 text-[13px] leading-5 " +
  "font-semibold text-surface tabular-nums";
const outOfStockStyles =
  "absolute inset-x-0 bottom-0 bg-foreground/85 py-1.5 text-center text-[13px] leading-5 " +
  "font-medium text-surface";

const nameStyles =
  "font-heading text-[17px] leading-snug font-semibold tracking-[-0.005em] text-foreground lg:text-lg";
const linkStyles =
  "card-link line-clamp-2 after:absolute after:inset-0 focus-visible:outline-none";
const factStyles = "line-clamp-2 text-sm leading-5 text-muted-foreground";

export function ArtisanProductCard({ card, storeSlug, imageSizes }: ArtisanProductCardProps) {
  const discount = discountPercentage(card.originalPrice, card.price);
  const underName = pieceFacts(card).filter(({ name }) => name !== "Care");

  return (
    <article className={cardStyles}>
      <div className={frameStyles}>
        <StoreProductPhoto card={card} imageSizes={imageSizes} className={photoStyles} />
        {/* Screen readers hear both prices below. */}
        {discount >= 1 && (
          <span aria-hidden="true" className={discountStyles}>
            -{discount}%
          </span>
        )}
        {card.outOfStock && <span className={outOfStockStyles}>Out of stock</span>}
        <div className="absolute top-2.5 right-2.5">
          <StoreWishlistButton
            storeSlug={storeSlug}
            productSlug={card.slug}
            productName={card.name}
            size="small"
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col pt-3">
        <h3 className={nameStyles}>
          <Link href={card.href} className={linkStyles}>
            {card.name}
          </Link>
        </h3>
        {underName.map(({ name, value }) => (
          <p key={name} className={`mt-0.5 ${factStyles}`}>
            <span className="sr-only">{name}: </span>
            {value}
          </p>
        ))}
        <ProductPrice
          currentPrice={card.price}
          originalPrice={card.originalPrice}
          className="mt-1.5"
        />
        <div className="mt-auto pt-3">
          <StoreBuyButton card={card} storeSlug={storeSlug} />
        </div>
      </div>
    </article>
  );
}
