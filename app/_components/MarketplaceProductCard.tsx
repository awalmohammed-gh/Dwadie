"use client";

// A product card in the marketplace catalog, on the product page's rows and
// on Favorites: a square photo, name, store, price and a full width action.
// The photo and name open the product's marketplace page, the store name
// opens the store's own website, and the heart saves the product to that
// store's wishlist.
//
// The action depends on the product:
//   in stock, no options    → a button that adds it to the bag
//   in stock, with options  → a link to the product page to choose them,
//                             because the bag needs a size or colour
//   out of stock            → a disabled button
//
// The homepage has its own smaller card, HomeProductCard.

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ImageOff } from "lucide-react";
import { StoreWishlistButton } from "@/components/store-website/StoreWishlistButton";
import type { MarketplaceCardProduct, QuickAdd } from "@/lib/types";

type MarketplaceProductCardProps = {
  product: MarketplaceCardProduct;
  onAddToBag: (quickAdd: QuickAdd) => void;
  /** Load the photo straight away, for the first card on the page. */
  preloadImage?: boolean;
  /** "wide" is a little less tall than the usual square, for the rows on
      the product page. */
  photoShape?: "square" | "wide";
};

// How long "Added" shows after a tap before the button goes back.
const addedMessageMs = 1100;

// ── Styles ───────────────────────────────────────────────────

// The card: a white box with a light edge and a soft shadow that grows on
// hover. h-full: cards in one grid row stretch to the same height.
const cardStyles = "flex h-full min-w-0 flex-col rounded-xl border border-border bg-surface shadow-xs hover:shadow-sm";

// The photo area: rounded top corners, and sand behind photos that do not
// fill it.
const photoLinkStyles = "relative block overflow-hidden rounded-t-xl bg-sand";
const photoShapes = { square: "aspect-square", wide: "aspect-[1.15]" };

// The photo zooms in a little on hover, unless the device asks for less motion.
const photoStyles = "object-cover transition-transform duration-200 hover:scale-105 motion-reduce:transform-none";

// "No photo": a grey icon and words, centred in the photo area.
const noPhotoStyles = "absolute inset-0 flex flex-col items-center justify-center gap-1 text-xs text-muted-foreground";

// Badges in the photo's top left corner.
const outOfStockBadgeStyles =
  "absolute top-2 left-2 rounded-full bg-surface px-2 py-1 text-xs font-bold text-foreground shadow-xs";
const discountBadgeStyles =
  "absolute top-1.5 left-1.5 rounded-full bg-accent px-2 py-0.5 " +
  "text-xs leading-tight font-extrabold text-forest";

// The text area under the photo.
const bodyStyles = "flex min-w-0 flex-1 flex-col p-2.5 sm:p-3";

// The prices, one above the other in every card, as on HomeProductCard: the
// price to pay is first for screen readers and shows last (col-reverse), so
// it lines up across a row where only some cards have an old price.
const pricesStyles = "flex flex-col-reverse whitespace-nowrap leading-tight";

// The action button or link: green, full width and 44px tall, an easy tap
// target.
const actionStyles =
  "grid min-h-11 w-full shrink-0 place-items-center rounded-md px-1 " +
  "bg-forest text-xs font-bold text-surface transition-colors";

// The add button greys out when the product is out of stock.
const addButtonStates = "enabled:hover:bg-primary-hover disabled:bg-muted disabled:text-muted-foreground";

export function MarketplaceProductCard({
  product,
  onAddToBag,
  preloadImage = false,
  photoShape = "square",
}: MarketplaceProductCardProps) {
  const [justAdded, setJustAdded] = useState(false);
  const resetTimer = useRef<number>(undefined);

  // Stop the "Added" timer if the card leaves the page before it ends.
  useEffect(() => () => window.clearTimeout(resetTimer.current), []);

  function handleAdd() {
    if (product.quickAdd === undefined) {
      return;
    }
    onAddToBag(product.quickAdd);
    setJustAdded(true);
    window.clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => setJustAdded(false), addedMessageMs);
  }

  // ── The badge in the photo's corner ──
  let badge: ReactNode = null;
  if (!product.inStock) {
    badge = <span className={outOfStockBadgeStyles}>Out of stock</span>;
  } else if (product.discountPercent) {
    badge = (
      <span className={discountBadgeStyles}>
        <span className="sr-only">Discount </span>-{product.discountPercent}%
      </span>
    );
  }

  // ── The action (see the table at the top of this file) ──
  let addLabel = "Add to bag";
  let addButtonName = `Add ${product.name} to bag`;
  if (justAdded) {
    addLabel = "Added to bag";
    addButtonName = `${product.name} added to bag`;
  }

  let action = (
    <button
      type="button"
      disabled={!product.inStock}
      onClick={handleAdd}
      aria-label={addButtonName}
      className={`${actionStyles} ${addButtonStates}`}
    >
      {addLabel}
    </button>
  );
  if (product.inStock && product.quickAdd === undefined) {
    action = (
      <Link
        href={product.productHref}
        aria-label={`Choose options for ${product.name}`}
        className={`${actionStyles} hover:bg-primary-hover`}
      >
        Choose options
      </Link>
    );
  }

  return (
    <article className={cardStyles}>
      <div className="relative">
        {/* Hidden from screen readers and the keyboard: the name below is
            the same link, so it would be heard twice. */}
        <Link href={product.productHref} tabIndex={-1} aria-hidden="true" className={`${photoLinkStyles} ${photoShapes[photoShape]}`}>
          {product.imageSrc ? (
            <Image
              src={product.imageSrc}
              alt=""
              fill
              preload={preloadImage}
              sizes="(min-width: 1280px) 290px, (min-width: 1024px) 24vw, (min-width: 640px) 32vw, 48vw"
              className={photoStyles}
            />
          ) : (
            <span className={noPhotoStyles}>
              <ImageOff aria-hidden="true" className="size-6" />
              No photo
            </span>
          )}
        </Link>
        {badge}
        <div className="absolute top-1.5 right-1.5">
          {/* size-8!: the ! overrides the wishlist button's own larger size. */}
          <StoreWishlistButton storeSlug={product.vendorSlug} productSlug={product.productSlug} productName={product.name} className="size-8! [&>svg]:size-4" />
        </div>
      </div>

      <div className={bodyStyles}>
        <h3 className="font-heading text-sm leading-snug font-extrabold text-foreground">
          <Link href={product.productHref} className="line-clamp-2 rounded-xs hover:underline hover:underline-offset-2">{product.name}</Link>
        </h3>
        <Link href={product.vendorHref} className="mt-0.5 block truncate rounded-xs text-xs text-muted-foreground hover:text-primary hover:underline">
          {product.vendorName}
        </Link>

        {/* mt-auto pushes the price and action to the bottom of the card. */}
        <div className="mt-auto flex flex-col gap-1.5 pt-3">
          <p className={pricesStyles}>
            <span className="text-[15px] font-extrabold text-primary sm:text-base">{product.price}</span>
            {product.originalPrice && <del className="text-xs text-muted-foreground">{product.originalPrice}</del>}
          </p>
          {action}
        </div>
      </div>
    </article>
  );
}
