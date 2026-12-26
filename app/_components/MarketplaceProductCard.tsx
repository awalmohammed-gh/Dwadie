"use client";

// A product card on the marketplace: photo, name, store, price and one
// action. The photo and name open the product's marketplace page, the store
// name opens the store's own website, and the heart saves the product to
// that store's wishlist.
//
// The action depends on the product:
//   in stock, no options    → a button that adds it to the bag
//   in stock, with options  → a link to the product page to choose them,
//                             because the bag needs a size or colour
//   out of stock            → a disabled button in the catalog, nothing on
//                             the homepage shelves
//
// Two looks:
//   homepage shelves (default) → a shorter photo and smaller text
//   catalog                    → a square photo, larger text and a full width
//                                "Add to bag" button, for /marketplace and the
//                                product page's shelves

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, ImageOff, ShoppingCart } from "lucide-react";
import { StoreWishlistButton } from "@/components/store-website/StoreWishlistButton";
import type { MarketplaceCardProduct, QuickAdd } from "@/lib/types";

type MarketplaceProductCardProps = {
  product: MarketplaceCardProduct;
  onAddToBag: (quickAdd: QuickAdd) => void;
  /** Words on the action ("Add to Cart") instead of only an icon. */
  showCartLabel?: boolean;
  /** The catalog look: square photo, larger text, full width button. */
  catalog?: boolean;
  /** Load the photo straight away, for the first card on the page. */
  preloadImage?: boolean;
};

// How long "Added" shows after a tap before the button goes back.
const addedMessageMs = 1100;

// ── Styles ───────────────────────────────────────────────────

// The card: a white box with a light edge and a soft shadow that grows on hover.
const cardStyles = "flex min-w-0 flex-col rounded-xl border border-border bg-surface shadow-xs hover:shadow-sm";

// The photo area: rounded top corners, a warm cream behind photos that do
// not fill it, and the photo's shape set per look below.
const photoLinkStyles = "relative block overflow-hidden rounded-t-xl bg-[#f7f2e9]";
const catalogPhotoShape = "aspect-square";
const shelfPhotoShape = "aspect-[1.3]";

// The photo zooms in a little on hover, unless the device asks for less motion.
const photoStyles = "object-cover transition-transform duration-200 hover:scale-105 motion-reduce:transform-none";

// "No photo": a grey icon and words, centred in the photo area.
const noPhotoStyles = "absolute inset-0 flex flex-col items-center justify-center gap-1 text-xs text-muted-foreground";

// Badges in the photo's top left corner.
const outOfStockBadgeStyles =
  "absolute top-2 left-2 rounded-full bg-surface px-2 py-1 text-[10px] font-bold text-foreground shadow-xs";
const discountBadgeShape = "absolute top-1.5 left-1.5 rounded-full px-2 py-0.5 text-[11px] leading-tight font-bold";
// Catalog: soft orange. Shelves: solid green.
const catalogDiscountColours = "bg-[#fff1e8] text-[#923812]";
const shelfDiscountColours = "bg-[#087241] text-surface";

// The text area under the photo.
const catalogBodyStyles = "flex min-w-0 flex-1 flex-col p-2.5 sm:p-3";
const shelfBodyStyles = "flex min-w-0 flex-1 flex-col p-2";

// The action button or link: green, rounded, bold. Its size depends on the look.
const actionBaseStyles = "grid shrink-0 place-items-center rounded-md bg-primary font-bold text-surface transition-colors";
// Catalog: full width and 44px tall, an easy tap target.
const catalogActionSize = "min-h-11 w-full px-1 text-xs";
// Shelf with words: full width, 32px tall.
const labelledActionSize = "min-h-8 w-full px-1 text-xs";
// Shelf with only an icon: a 32px square.
const iconActionSize = "size-8";

// The add button greys out when the product is out of stock.
const addButtonStates = "enabled:hover:bg-primary-hover disabled:bg-muted disabled:text-muted-foreground";

export function MarketplaceProductCard({
  product,
  onAddToBag,
  showCartLabel = false,
  catalog = false,
  preloadImage = false,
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

  // ── The look ──
  let actionSize = iconActionSize;
  if (showCartLabel) {
    actionSize = labelledActionSize;
  }
  let photoShape = shelfPhotoShape;
  let bodyStyles = shelfBodyStyles;
  let discountColours = shelfDiscountColours;
  let titleSize = "text-[13px]";
  let priceSize = "text-sm";
  let priceRowSpacing = "pt-1";
  let addLabel = "Add to Cart";
  let addedLabel = "Added to Cart";
  if (catalog) {
    actionSize = catalogActionSize;
    photoShape = catalogPhotoShape;
    bodyStyles = catalogBodyStyles;
    discountColours = catalogDiscountColours;
    titleSize = "text-sm";
    priceSize = "text-[15px] sm:text-base";
    priceRowSpacing = "pt-3";
    addLabel = "Add to bag";
    addedLabel = "Added to bag";
  }
  const actionStyles = `${actionBaseStyles} ${actionSize}`;

  // With words, the price sits above a full width button. With only an
  // icon, the price and the icon button share one row.
  let priceRowLayout = "items-end justify-between";
  if (showCartLabel) {
    priceRowLayout = "flex-col";
  }

  // ── The badge in the photo's corner ──
  // The catalog marks out of stock products on the photo. Otherwise a
  // discount shows its percentage.
  let badge: ReactNode = null;
  if (catalog && !product.inStock) {
    badge = <span className={outOfStockBadgeStyles}>Out of stock</span>;
  } else if (product.discountPercent) {
    badge = (
      <span className={`${discountBadgeShape} ${discountColours}`}>
        <span className="sr-only">Discount </span>−{product.discountPercent}%
      </span>
    );
  }

  // ── The action (see the table at the top of this file) ──
  let addContent: ReactNode = <ShoppingCart aria-hidden="true" className="size-4" />;
  if (showCartLabel && justAdded) {
    addContent = addedLabel;
  } else if (showCartLabel) {
    addContent = addLabel;
  } else if (justAdded) {
    addContent = <Check aria-hidden="true" className="size-4" />;
  }

  let addButtonName = `Add ${product.name} to bag`;
  if (justAdded) {
    addButtonName = `${product.name} added to bag`;
  }

  let action: ReactNode = null;
  if (product.inStock && product.quickAdd === undefined) {
    let chooseContent: ReactNode = <ArrowRight aria-hidden="true" className="size-4" />;
    if (showCartLabel) {
      chooseContent = "Choose options";
    }
    action = (
      <Link
        href={product.productHref}
        aria-label={`Choose options for ${product.name}`}
        className={`${actionStyles} hover:bg-primary-hover`}
      >
        {chooseContent}
      </Link>
    );
  } else if (product.inStock || catalog) {
    action = (
      <button
        type="button"
        disabled={!product.inStock}
        onClick={handleAdd}
        aria-label={addButtonName}
        className={`${actionStyles} ${addButtonStates}`}
      >
        {addContent}
      </button>
    );
  }

  return (
    // h-full in the catalog: cards in one grid row stretch to the same height.
    <article className={catalog ? `${cardStyles} h-full` : cardStyles}>
      <div className="relative">
        {/* Hidden from screen readers and the keyboard: the name below is
            the same link, so it would be heard twice. */}
        <Link href={product.productHref} tabIndex={-1} aria-hidden="true" className={`${photoLinkStyles} ${photoShape}`}>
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
        <h3 className={`font-heading leading-snug font-extrabold text-foreground ${titleSize}`}>
          <Link href={product.productHref} className="line-clamp-2 rounded-xs hover:underline hover:underline-offset-2">{product.name}</Link>
        </h3>
        <Link href={product.vendorHref} className="mt-0.5 block truncate rounded-xs text-[11px] text-muted-foreground hover:text-primary hover:underline">
          {product.vendorName}
        </Link>

        {/* mt-auto pushes the price and action to the bottom of the card. */}
        <div className={`mt-auto flex gap-1.5 ${priceRowSpacing} ${priceRowLayout}`}>
          <div className="min-w-0">
            <p className="flex flex-wrap items-baseline gap-x-1.5">
              <span className={`font-extrabold text-primary ${priceSize}`}>{product.price}</span>
              {product.originalPrice && <del className="text-[11px] text-muted-foreground">{product.originalPrice}</del>}
            </p>
            {/* Shelves have no out of stock badge, so they say it here. */}
            {!catalog && !product.inStock && <p className="text-[11px] text-muted-foreground">Out of stock</p>}
          </div>
          {action}
        </div>
      </div>
    </article>
  );
}
