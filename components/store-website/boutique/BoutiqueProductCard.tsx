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

// Template 2 (Boutique) Phase 4: Editorial 3 to 4 fashion product card.
//
// Designed for clothing, sneakers, footwear, handbags and jewellery:
//   - Tall portrait photography with a consistent 3 to 4 image ratio
//     (`aspect-[3/4]`) on Soft Beige (`bg-store-band`, #E5DFD8), free of
//     heavy card borders to keep focus on the garment photography.
//   - Genuine discount badge in the top-left and wishlist heart button in
//     the top-right.
//   - Beneath the photograph: editorial product title, bold Burgundy price
//     with strikethrough original price when discounted, available colour
//     variation tags/dots when configured on the product, and a clean
//     action control.
//   - Enforces variation selection: products with size or colour variations
//     render "Select options" linking to the product page so shoppers choose
//     the exact size and colour before adding to cart.
//
// Client Component: manages cart addition, wishlist heart and image fallback.

type BoutiqueProductCardProps = {
  card: CardData;
  storeSlug: string;
  imageSizes: string;
};

// Known colour swatch hex mapping for visual colour dots alongside labels.
const namedColourHex: Record<string, string> = {
  black: "#202020",
  white: "#FAF8F5",
  ivory: "#F6F1E7",
  cream: "#F3EDE1",
  beige: "#D8CFC4",
  brown: "#6B4423",
  tan: "#B68655",
  gold: "#C89B3C",
  yellow: "#E0A82E",
  red: "#9E2A2B",
  burgundy: "#783143",
  wine: "#722F37",
  green: "#1E4D3D",
  emerald: "#17643B",
  blue: "#1E3A8A",
  navy: "#14253B",
  pink: "#D8A6A1",
};

// ── Styles ───────────────────────────────────────────────────

// Editorial borderless card column with keyboard focus ring around the card.
const cardStyles =
  "group relative flex h-full flex-col " +
  "has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 " +
  "has-[a:focus-visible]:outline-store-action";

// Consistent 3 to 4 portrait frame on Soft Beige (#E5DFD8).
const portraitFrameStyles =
  "relative aspect-[3/4] w-full overflow-hidden rounded-sm bg-store-band";

const photoStyles =
  "object-cover transition-transform duration-500 group-hover:scale-[1.03]";

const fallbackStyles =
  "absolute inset-0 flex flex-col items-center justify-center gap-1.5 " +
  "text-xs text-muted-foreground";

const heartPositionStyles = "absolute top-2.5 right-2.5 z-10";

const detailsWrapStyles = "flex flex-1 flex-col pt-3.5";

const titleStyles =
  "line-clamp-2 text-[15px] leading-5 font-semibold text-foreground " +
  "lg:text-base lg:leading-5.5";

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

const actionRowStyles = "mt-auto pt-3.5";

const selectOptionsStyles =
  "relative z-10 inline-flex h-10 w-full items-center justify-center " +
  "rounded-sm border border-foreground/25 bg-transparent px-3 text-[13px] " +
  "font-medium tracking-wide text-foreground transition-colors duration-150 " +
  "hover:border-store-action hover:bg-store-action hover:text-surface";

export function BoutiqueProductCard({
  card,
  storeSlug,
  imageSizes,
}: BoutiqueProductCardProps) {
  const cart = useCart(storeSlug);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const showPhoto = card.imageSrc !== undefined && card.imageSrc !== failedSrc;

  return (
    <article className={cardStyles}>
      <div className={portraitFrameStyles}>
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

      <div className={detailsWrapStyles}>
        <h3 className={titleStyles}>
          <Link href={card.href} className={stretchedLinkStyles}>
            {card.name}
          </Link>
        </h3>

        <ProductPrice
          currentPrice={card.price}
          originalPrice={card.originalPrice}
          priceColour="store-accent"
          className="mt-1.5 [&>span:first-child]:font-heading [&>span:first-child]:font-bold"
        />

        {card.outOfStock && (
          <p className={outOfStockTextStyles}>Out of stock</p>
        )}

        {card.colourOptions !== undefined && card.colourOptions.length > 0 && (
          <ul
            aria-label="Available colours"
            className={coloursRowStyles}
          >
            {card.colourOptions.slice(0, 4).map((colour) => {
              const swatchHex = namedColourHex[colour.trim().toLowerCase()];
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
              showIcon={false}
              className="z-10 rounded-sm"
            />
          )}
        </div>
      </div>
    </article>
  );
}
