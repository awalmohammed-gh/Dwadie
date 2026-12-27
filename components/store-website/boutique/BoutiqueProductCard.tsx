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

// A product on a Boutique store (17.32): a tall photo with no box round it,
// then the name, the price, and the sizes and colours the shopper can buy.
//
// A product with sizes or colours has a "Choose a size" button that opens
// its page. Any other has "Add to cart", which adds it straight away.
//
// Client Component: manages cart addition, wishlist heart and image fallback.

type BoutiqueProductCardProps = {
  card: CardData;
  storeSlug: string;
  imageSizes: string;
  /** The photo grows to fill the card's place from 1024px: the large first
      picture on the homepage (BoutiqueLookbook). */
  fillsHeight?: boolean;
  /** Below 1024px the card is as wide as the screen, so from 640px its
      photo is wide instead of tall. */
  isWide?: boolean;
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

// The photo's frame: 4 to 5, as wide as the card.
const frameStyles = "relative w-full overflow-hidden rounded-sm bg-store-band";
const frameShape = "aspect-[4/5]";
const wideFrameShape = "aspect-[4/5] sm:max-lg:aspect-[3/2]";
const fillingFrameShape = `${wideFrameShape} lg:aspect-auto lg:flex-1`;

const photoStyles =
  "object-cover transition-transform duration-500 group-hover:scale-[1.03] " +
  "motion-reduce:transition-none motion-reduce:group-hover:scale-100";

const fallbackStyles =
  "absolute inset-0 flex flex-col items-center justify-center gap-1.5 " +
  "text-xs text-muted-foreground";

const heartPositionStyles = "absolute top-2.5 right-2.5 z-10";

// Under the photo. It takes the space left over, so the buttons in a row
// line up; beside a photo that fills the height, there is none to take.
const detailsStyles = "flex flex-col pt-3.5";
const growingDetailsStyles = `${detailsStyles} flex-1`;

const titleStyles =
  "line-clamp-2 text-[15px] leading-5 font-medium text-foreground lg:text-base lg:leading-6";

// "Sizes S, M, L": only the ones that can be bought.
const sizesStyles = "mt-1 text-[13px] leading-5 text-muted-foreground";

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

// The same height and shape as the outlined "Add to cart".
const chooseStyles =
  "relative z-10 inline-flex h-10 w-full items-center justify-center rounded-sm border " +
  "border-foreground/30 px-3 text-sm font-semibold whitespace-nowrap text-foreground " +
  "transition-colors duration-150 before:absolute before:inset-x-0 before:-inset-y-[3px] " +
  "hover:border-store-action hover:bg-store-action hover:text-surface";

export function BoutiqueProductCard({
  card,
  storeSlug,
  imageSizes,
  fillsHeight = false,
  isWide = false,
}: BoutiqueProductCardProps) {
  const cart = useCart(storeSlug);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const showPhoto = card.imageSrc !== undefined && card.imageSrc !== failedSrc;
  const sizes = card.sizeOptions ?? [];

  let shape = frameShape;
  if (isWide) {
    shape = wideFrameShape;
  }
  if (fillsHeight) {
    shape = fillingFrameShape;
  }

  let detailsClasses = growingDetailsStyles;
  if (fillsHeight) {
    detailsClasses = detailsStyles;
  }

  let chooseWords = "Choose options";
  if (sizes.length > 0) {
    chooseWords = "Choose a size";
  }

  return (
    <article className={cardStyles}>
      <div className={`${frameStyles} ${shape}`}>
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

      <div className={detailsClasses}>
        <h3 className={titleStyles}>
          <Link href={card.href} className={stretchedLinkStyles}>
            {card.name}
          </Link>
        </h3>

        <ProductPrice
          currentPrice={card.price}
          originalPrice={card.originalPrice}
          priceColour="store-accent"
          className="mt-0.5"
        />

        {sizes.length > 0 && (
          <p className={sizesStyles}>
            {sizes.length === 1 ? "Size" : "Sizes"} {sizes.join(", ")}
          </p>
        )}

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
              showIcon={false}
              look="outline"
              className="z-10 rounded-sm"
            />
          )}
        </div>
      </div>
    </article>
  );
}
