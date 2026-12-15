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

// Template 4 (Beauty) Phase 4: Elegant cosmetics and skincare product card.
//
// Keeps product photography prominent while avoiding heavy card borders:
//   - Soft cream card surface (`bg-surface/85 rounded-2xl`) with a tall-square
//     rounded photograph well (`aspect-[4/4.2] bg-store-band`), genuine
//     discount badge (top-left) and wishlist heart button (top-right).
//   - Centered product name, stated size or volume (`card.unitLabel`, e.g.
//     "250g" or "50ml"), relevant shade/variation labels (`card.colourOptions`),
//     and Deep Plum price.
//   - Warm Dusty-Berry / Deep-Plum "Add to cart" button (or "Select options"
//     when variations must be selected first).
//
// Client Component: manages cart addition, wishlist heart and image fallback.

type BeautyProductCardProps = {
  card: CardData;
  storeSlug: string;
  imageSizes: string;
};

// ── Styles ───────────────────────────────────────────────────

const cardStyles =
  "group relative flex h-full flex-col rounded-2xl bg-surface/90 p-2.5 " +
  "shadow-[0_10px_28px_-18px_rgb(99_56_73/0.22)] transition-shadow duration-200 " +
  "hover:shadow-[0_16px_34px_-16px_rgb(99_56_73/0.3)] " +
  "has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 " +
  "has-[a:focus-visible]:outline-store-primary";

const imageFrameStyles =
  "relative aspect-[4/4.2] w-full overflow-hidden rounded-xl bg-store-band";

const imageStyles =
  "object-cover transition-transform duration-500 group-hover:scale-[1.03]";

const fallbackStyles =
  "absolute inset-0 flex flex-col items-center justify-center gap-1.5 " +
  "text-xs text-muted-foreground";

const heartPositionStyles = "absolute top-2.5 right-2.5 z-10";

const bodyStyles = "flex flex-1 flex-col items-center px-2 pt-3.5 pb-1.5 text-center";

const titleStyles =
  "line-clamp-2 text-[15px] leading-5 font-semibold text-[#292529] " +
  "lg:text-base";

const stretchedLinkStyles =
  "after:absolute after:inset-0 focus-visible:outline-none";

const metaSublineStyles = "mt-1 text-xs text-muted-foreground";

const shadesRowStyles = "mt-1.5 flex flex-wrap justify-center gap-1";
const shadePillStyles =
  "rounded-full bg-store-band px-2 py-0.5 text-[11px] font-medium " +
  "text-store-primary";

const outOfStockStyles =
  "mt-1 text-xs font-semibold text-error";

const actionWrapStyles = "mt-auto w-full pt-3.5";

const selectOptionsStyles =
  "relative z-10 inline-flex h-10 w-full items-center justify-center " +
  "rounded-xl border border-[#9B5560] px-3 text-sm font-semibold " +
  "text-[#9B5560] transition-colors duration-150 " +
  "hover:bg-[#9B5560] hover:text-surface";

export function BeautyProductCard({
  card,
  storeSlug,
  imageSizes,
}: BeautyProductCardProps) {
  const cart = useCart(storeSlug);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const showPhoto = card.imageSrc !== undefined && card.imageSrc !== failedSrc;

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

        {card.unitLabel !== undefined && (
          <p className={metaSublineStyles}>{card.unitLabel}</p>
        )}

        {card.colourOptions !== undefined && card.colourOptions.length > 0 && (
          <ul aria-label="Available shades" className={shadesRowStyles}>
            {card.colourOptions.slice(0, 3).map((shade) => (
              <li key={shade} className={shadePillStyles}>
                {shade}
              </li>
            ))}
          </ul>
        )}

        <ProductPrice
          currentPrice={card.price}
          originalPrice={card.originalPrice}
          priceColour="store-accent"
          className="mt-1.5 justify-center [&>span:first-child]:font-heading [&>span:first-child]:font-bold"
        />

        {card.outOfStock && (
          <p className={outOfStockStyles}>Out of stock</p>
        )}

        <div className={actionWrapStyles}>
          {card.hasOptions && !card.outOfStock ? (
            <Link
              href={card.href}
              aria-label={`Select options, ${card.name}`}
              className={selectOptionsStyles}
            >
              Select options
            </Link>
          ) : (
            <AddToCartButton
              productName={card.name}
              onAdd={() => cart.addItem(card.cartItem)}
              disabled={card.outOfStock}
              showIcon
              className="z-10 rounded-xl bg-[#9B5560] hover:bg-[#84454F] active:bg-[#84454F]"
            />
          )}
        </div>
      </div>
    </article>
  );
}
