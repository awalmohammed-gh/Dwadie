"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ImageOff, Minus, Plus, ShoppingCart } from "lucide-react";
import { useCart } from "@/components/cart/useCart";
import { DiscountBadge } from "@/components/marketplace/DiscountBadge";
import { ProductPrice } from "@/components/marketplace/ProductPrice";
import { StoreWishlistButton } from "@/components/store-website/StoreWishlistButton";
import { largestQuantity } from "@/lib/cart";
import type { StoreProductCard as CardData } from "@/lib/types";

// Template 3 (Fresh) Phase 5: Compact grocery product card.
//
// Built for fast, high-volume grocery shopping:
//   - Compact bordered white card with a 4 to 3 photograph frame, genuine
//     discount badge (top-left) and wishlist heart (top-right).
//   - Product title, warm Orange price paired directly with the stated
//     package size or unit (`card.unitLabel`, e.g. "/ 5kg" or "/ 250g"),
//     and clear stock availability.
//   - Inline quantity stepper (`- N +`) once an item without complex options
//     is in the shopper's cart, so customers can add multiple bags, bottles
//     or trays without leaving the product grid.
//
// Client Component: interacts with the store's cart and wishlist.

type FreshProductCardProps = {
  card: CardData;
  storeSlug: string;
  imageSizes: string;
};

// ── Styles ───────────────────────────────────────────────────

const cardStyles =
  "group relative flex h-full flex-col overflow-hidden rounded-2xl border " +
  "border-border bg-surface transition-all duration-150 " +
  "hover:border-store-primary/35 hover:shadow-[0_10px_24px_-12px_rgb(23_100_59/0.16)] " +
  "has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 " +
  "has-[a:focus-visible]:outline-store-primary";

const imageFrameStyles =
  "relative aspect-[4/3] w-full overflow-hidden bg-store-band/60";

const imageStyles =
  "object-cover transition-transform duration-300 group-hover:scale-[1.03]";

const fallbackStyles =
  "absolute inset-0 flex flex-col items-center justify-center gap-1 " +
  "text-xs text-muted-foreground";

const heartPositionStyles = "absolute top-2 right-2 z-10";

const bodyStyles = "flex flex-1 flex-col p-3.5";

const titleStyles =
  "line-clamp-2 font-heading text-[15px] leading-5 font-bold text-foreground";

const stretchedLinkStyles =
  "after:absolute after:inset-0 focus-visible:outline-none";

const priceUnitRowStyles =
  "mt-1.5 flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1";

const priceAndUnitClusterStyles = "flex flex-wrap items-baseline gap-1";
const unitStyles = "text-xs font-medium text-muted-foreground";

const inStockStyles =
  "text-[11px] font-semibold text-success-strong";
const outOfStockStyles =
  "rounded-full bg-error-soft px-2 py-0.5 text-[11px] font-semibold text-error";

const actionAreaStyles = "mt-auto pt-3";

// Fresh Green Add to Cart button matching the Fresh mockup.
const addButtonStyles =
  "relative z-10 inline-flex h-10 w-full items-center justify-center gap-1.5 " +
  "rounded-lg bg-store-primary px-3 text-sm font-bold text-surface " +
  "transition-colors duration-150 hover:bg-store-primary-hover " +
  "disabled:bg-muted disabled:text-muted-foreground";

const selectOptionsStyles =
  "relative z-10 inline-flex h-10 w-full items-center justify-center " +
  "rounded-lg border border-store-primary px-3 text-sm font-bold " +
  "text-store-primary transition-colors duration-150 hover:bg-store-band";

// Inline quantity stepper once added to cart.
const stepperStyles =
  "relative z-10 flex h-10 w-full items-center justify-between rounded-lg " +
  "border border-store-primary bg-store-band px-1.5";

const stepBtnStyles =
  "inline-flex size-7 items-center justify-center rounded-md bg-surface " +
  "text-store-primary shadow-2xs transition-colors duration-150 " +
  "hover:bg-store-primary hover:text-surface disabled:opacity-45";

const qtyTextStyles =
  "text-sm font-extrabold text-store-primary tabular-nums";

export function FreshProductCard({
  card,
  storeSlug,
  imageSizes,
}: FreshProductCardProps) {
  const cart = useCart(storeSlug);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const showPhoto = card.imageSrc !== undefined && card.imageSrc !== failedSrc;

  // Check whether this single-variant product is already in the cart so we
  // can show fast inline quantity controls.
  const existingItem = !card.hasOptions
    ? cart.items.find((item) => item.id === card.cartItem.id)
    : undefined;
  const currentQty = existingItem?.quantity ?? 0;

  function handleDecrease() {
    if (existingItem === undefined) {
      return;
    }
    if (existingItem.quantity <= 1) {
      cart.removeItem(existingItem.id);
    } else {
      cart.setQuantity(existingItem.id, existingItem.quantity - 1);
    }
  }

  function handleIncrease() {
    if (existingItem === undefined) {
      cart.addItem(card.cartItem);
      return;
    }
    if (existingItem.quantity < largestQuantity) {
      cart.setQuantity(existingItem.id, existingItem.quantity + 1);
    }
  }

  return (
    <article className={cardStyles}>
      <div className={imageFrameStyles}>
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

        <div aria-hidden="true">
          <DiscountBadge
            originalPrice={card.originalPrice}
            currentPrice={card.price}
          />
        </div>

        <div className={heartPositionStyles}>
          <StoreWishlistButton
            storeSlug={storeSlug}
            productSlug={card.slug}
            productName={card.name}
          />
        </div>
      </div>

      <div className={bodyStyles}>
        <h3 className={titleStyles}>
          <Link href={card.href} className={stretchedLinkStyles}>
            {card.name}
          </Link>
        </h3>

        <div className={priceUnitRowStyles}>
          <div className={priceAndUnitClusterStyles}>
            <ProductPrice
              currentPrice={card.price}
              originalPrice={card.originalPrice}
              priceColour="store-accent"
              className="[&>span:first-child]:font-heading [&>span:first-child]:font-extrabold"
            />
            {card.unitLabel !== undefined && (
              <span className={unitStyles}>/ {card.unitLabel}</span>
            )}
          </div>

          {card.outOfStock ? (
            <span className={outOfStockStyles}>Out of stock</span>
          ) : (
            <span className={inStockStyles}>In stock</span>
          )}
        </div>

        <div className={actionAreaStyles}>
          {card.hasOptions && !card.outOfStock ? (
            <Link
              href={card.href}
              aria-label={`Select options, ${card.name}`}
              className={selectOptionsStyles}
            >
              Select options
            </Link>
          ) : currentQty > 0 && !card.outOfStock ? (
            <div
              role="group"
              aria-label={`Quantity for ${card.name}`}
              className={stepperStyles}
            >
              <button
                type="button"
                onClick={handleDecrease}
                aria-label={`Decrease quantity of ${card.name}`}
                className={stepBtnStyles}
              >
                <Minus aria-hidden="true" className="size-3.5" />
              </button>
              <span aria-live="polite" className={qtyTextStyles}>
                {currentQty} in cart
              </span>
              <button
                type="button"
                onClick={handleIncrease}
                disabled={currentQty >= largestQuantity}
                aria-label={`Increase quantity of ${card.name}`}
                className={stepBtnStyles}
              >
                <Plus aria-hidden="true" className="size-3.5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              disabled={card.outOfStock}
              aria-label={`Add to Cart, ${card.name}`}
              onClick={() => cart.addItem(card.cartItem)}
              className={addButtonStyles}
            >
              <ShoppingCart aria-hidden="true" className="size-4 shrink-0" />
              <span>{card.outOfStock ? "Out of stock" : "Add to Cart"}</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
