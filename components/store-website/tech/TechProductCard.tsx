"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ImageOff } from "lucide-react";
import { useCart } from "@/components/cart/useCart";
import { AddToCartButton } from "@/components/marketplace/AddToCartButton";
import { DiscountBadge } from "@/components/marketplace/DiscountBadge";
import { ProductPrice } from "@/components/marketplace/ProductPrice";
import { StoreWishlistButton } from "@/components/store-website/StoreWishlistButton";
import type { StoreProductCard as CardData } from "@/lib/types";

// Template 1 (Tech) Phase 4: Structured rectangular product card.
//
// Built for electronics, phones, computers, audio gear and accessories:
//   - Crisp white rectangular card with subtle border and hover elevation.
//   - Cool light-grey (#F4F6F9, `bg-store-band`) 4 to 3 top photograph well
//     with genuine discount badge (top-left) and wishlist heart (top-right).
//   - Bold sans-serif product title linked across the card to the product
//     details page.
//   - Concise specification bullet list (`card.specs`, up to 3 lines) when
//     factual specifications exist in the vendor's product description.
//   - Bold Electric Blue price (`ProductPrice` with `store-accent`), crossed
//     out original price when discounted, and clear stock availability pill.
//   - Full-width Electric Blue "Add to cart" button (`AddToCartButton` with
//     shopping bag icon), or an outlined "Select options" link when the
//     product has variations (sizes, storage or colours).
//
// Client Component: connects to the store's cart, wishlist and image error
// fallback state.

type TechProductCardProps = {
  card: CardData;
  storeSlug: string;
  /** Responsive `sizes` hint matching the grid's column breakpoints. */
  imageSizes: string;
};

// ── Styles ───────────────────────────────────────────────────

// Structured rectangular white card with 16px corners and focus-within ring.
const cardStyles =
  "group relative flex h-full flex-col overflow-hidden rounded-2xl border " +
  "border-border bg-surface transition-all duration-150 " +
  "hover:border-input hover:shadow-[0_12px_28px_-14px_rgb(20_37_59/0.16)] " +
  "has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 " +
  "has-[a:focus-visible]:outline-store-action";

// Top photograph well: 1 to 1 square studio frame on cool light grey (#F4F6F9)
// so phones, smartwatches, earbuds and laptops never clip at top or bottom.
const imageWellStyles =
  "relative aspect-square w-full overflow-hidden border-b border-border/70 " +
  "bg-store-band";

const imageStyles =
  "object-cover transition-transform duration-300 group-hover:scale-[1.03]";

// Placeholder shown when no photograph exists or loading fails.
const fallbackStyles =
  "absolute inset-0 flex flex-col items-center justify-center gap-1.5 " +
  "text-xs font-medium text-muted-foreground";

// Wishlist heart positioned cleanly inside the top-right corner of the well.
const wishlistPositionStyles = "absolute top-2.5 right-2.5 z-10";

// Card body with spacious padding and flex-grow so action buttons align across rows.
const bodyStyles = "flex flex-1 flex-col p-3.5 sm:p-4";

// Bold Plus Jakarta Sans title, clamped to 2 lines.
const titleStyles =
  "line-clamp-2 font-heading text-[15px] leading-5 font-bold " +
  "text-store-primary lg:text-base lg:leading-5.5";

// Stretches the title link over the whole card while interactive buttons sit above at z-10.
const stretchedLinkStyles =
  "after:absolute after:inset-0 focus-visible:outline-none";

// Factual specification bullet list extracted from the vendor's description.
const specsListStyles =
  "mt-2 flex flex-col gap-1 text-xs leading-4 text-muted-foreground";

const specItemStyles = "flex items-start gap-1.5";
const specDotStyles =
  "mt-1.5 size-1 shrink-0 rounded-full bg-muted-foreground/70";

// Bottom metadata block pinned above the action button.
const priceAndStockRowStyles =
  "mt-auto flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1 pt-3";

// Subtle stock availability indicators so shoppers immediately know status.
const inStockStyles =
  "inline-flex items-center gap-1 text-[11px] font-semibold text-success-strong";
const inStockDotStyles = "size-1.5 rounded-full bg-success";
const outOfStockStyles =
  "inline-flex items-center rounded-full bg-error-soft px-2 py-0.5 " +
  "text-[11px] font-semibold text-error";

// Action area at the bottom of the card.
const actionWrapStyles = "mt-3";

// Outlined button link for products requiring variant selection first.
const selectOptionsLinkStyles =
  "relative z-10 inline-flex h-10 w-full items-center justify-center " +
  "rounded-control border border-store-action px-3 text-sm font-semibold " +
  "text-store-action transition-colors duration-150 hover:bg-store-action-soft";

export function TechProductCard({
  card,
  storeSlug,
  imageSizes,
}: TechProductCardProps) {
  const cart = useCart(storeSlug);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const showPhoto = card.imageSrc !== undefined && card.imageSrc !== failedSrc;

  return (
    <article className={cardStyles}>
      {/* Top photograph well with discount badge and wishlist heart */}
      <div className={imageWellStyles}>
        {showPhoto ? (
          <Image
            src={card.imageSrc ?? ""}
            alt=""
            fill
            sizes={imageSizes}
            onError={() => setFailedSrc(card.imageSrc ?? null)}
            className={imageStyles}
          />
        ) : (
          <div aria-hidden="true" className={fallbackStyles}>
            <ImageOff className="size-7" />
            <span>No photo</span>
          </div>
        )}

        {/* Decorative badge: ProductPrice below announces "was" to screen readers */}
        <div aria-hidden="true">
          <DiscountBadge
            originalPrice={card.originalPrice}
            currentPrice={card.price}
          />
        </div>

        <div className={wishlistPositionStyles}>
          <StoreWishlistButton
            storeSlug={storeSlug}
            productSlug={card.slug}
            productName={card.name}
          />
        </div>
      </div>

      {/* Product title, specifications, price, availability and cart CTA */}
      <div className={bodyStyles}>
        <h3 className={titleStyles}>
          <Link href={card.href} className={stretchedLinkStyles}>
            {card.name}
          </Link>
        </h3>

        {card.specs !== undefined && card.specs.length > 0 && (
          <ul aria-label="Key specifications" className={specsListStyles}>
            {card.specs.map((spec) => (
              <li key={spec} className={specItemStyles}>
                <span aria-hidden="true" className={specDotStyles} />
                <span className="line-clamp-1">{spec}</span>
              </li>
            ))}
          </ul>
        )}

        <div className={priceAndStockRowStyles}>
          <ProductPrice
            currentPrice={card.price}
            originalPrice={card.originalPrice}
            priceColour="store-accent"
            className="[&>span:first-child]:font-heading [&>span:first-child]:font-extrabold"
          />

          {card.outOfStock ? (
            <span className={outOfStockStyles}>Out of stock</span>
          ) : (
            <span className={inStockStyles}>
              <span aria-hidden="true" className={inStockDotStyles} />
              In stock
            </span>
          )}
        </div>

        <div className={actionWrapStyles}>
          {card.hasOptions && !card.outOfStock ? (
            <Link
              href={card.href}
              aria-label={`Select options, ${card.name}`}
              className={selectOptionsLinkStyles}
            >
              Select options
            </Link>
          ) : (
            <AddToCartButton
              productName={card.name}
              onAdd={() => cart.addItem(card.cartItem)}
              disabled={card.outOfStock}
              showIcon
              className="z-10"
            />
          )}
        </div>
      </div>
    </article>
  );
}
