"use client";

// A product in the marketplace catalog, on the product page's rows and on
// Favorites: a square photo, name, store, price and a full width action, with
// no box round them (17.64). In the catalog's list view the photo is on the
// left and the rest beside it.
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
// The homepage's HomeProductCard looks the same, and orders on WhatsApp where
// this one leads to the options.

import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ImageOff } from "lucide-react";
import { StoreWishlistButton } from "@/components/store-website/StoreWishlistButton";
import type { MarketplaceCardProduct, QuickAdd } from "@/lib/types";
import { CardCartButton, outlinedCardButton } from "./CardCartButton";

type MarketplaceProductCardProps = {
  product: MarketplaceCardProduct;
  onAddToBag: (quickAdd: QuickAdd) => void;
  /** Load the photo straight away, for the first card on the page. */
  preloadImage?: boolean;
  /** "wide" is a little less tall than the usual square, for the rows on
      the product page. */
  photoShape?: "square" | "wide";
  /** "card" (default) or "row", for the catalog's list view (17.44). */
  layout?: "card" | "row";
};

// ── Styles ───────────────────────────────────────────────────

// h-full: cards in one grid row stretch to the same height. relative keeps the
// words only screen readers hear inside the card, so they can't widen a page
// whose cards scroll sideways.
const cardStyles = "relative flex h-full min-w-0";

// The two layouts. A row's photo keeps its own width, a thin line is under
// each row, and from 640px the price and action move to a column at the end.
const layouts = {
  card: {
    card: "flex-col",
    photo: "",
    body: "flex-col pt-3",
    end: "mt-auto pt-2.5",
  },
  row: {
    card: "flex-row gap-4 border-b border-border pb-5 sm:gap-6",
    // As tall as the words beside it, and never less than square.
    photo: "h-full min-h-32 w-32 sm:min-h-40 sm:w-40",
    body: "flex-col sm:flex-row sm:items-center sm:gap-6",
    end: "mt-auto pt-2 sm:mt-0 sm:w-48 sm:shrink-0 sm:pt-0",
  },
};

const photoLinkStyles = "group relative block overflow-hidden rounded-md bg-[#f7f7f5]";
const photoShapes = { square: "aspect-square", wide: "aspect-[1.15]" };
const photoStyles = "object-cover transition-opacity duration-150 group-hover:opacity-90";

// "No photo": a grey icon and words, centred in the photo area.
const noPhotoStyles = "absolute inset-0 flex flex-col items-center justify-center gap-1 text-xs text-muted-foreground";

// "Out of stock", on the photo's top left corner.
const outOfStockStyles =
  "absolute top-2 left-2 rounded-sm bg-surface px-2 py-1 text-xs leading-none font-semibold text-foreground";

// The words beside or under the photo.
const bodyStyles = "flex min-w-0 flex-1";

export function MarketplaceProductCard({
  product,
  onAddToBag,
  preloadImage = false,
  photoShape = "square",
  layout = "card",
}: MarketplaceProductCardProps) {
  const layoutStyles = layouts[layout];
  const photoShapeStyles = layout === "card" ? photoShapes[photoShape] : "";

  // ── The small line above the price ──
  // The old price and the saving, or else why the product stands out.
  let priceNote: ReactNode = null;
  if (product.discountPercent) {
    priceNote = (
      <span className="mb-0.5 text-xs">
        <span className="sr-only">Was </span>
        <del className="text-muted-foreground">{product.originalPrice}</del>{" "}
        <span className="ml-0.5 font-semibold text-sale">-{product.discountPercent}%</span>
      </span>
    );
  } else if (product.highlight && product.inStock) {
    priceNote = <span className="mb-0.5 text-xs font-medium text-order">{product.highlight}</span>;
  }

  // ── The action (see the table at the top of this file) ──
  const quickAdd = product.inStock ? product.quickAdd : undefined;
  let action = <CardCartButton productName={product.name} quickAdd={quickAdd} onAdd={onAddToBag} />;
  if (product.inStock && product.quickAdd === undefined) {
    action = (
      <Link
        href={product.productHref}
        aria-label={`Choose options for ${product.name}`}
        className={outlinedCardButton}
      >
        Choose options
      </Link>
    );
  }

  return (
    <article className={`${cardStyles} ${layoutStyles.card}`}>
      <div className="relative shrink-0">
        {/* Hidden from screen readers and the keyboard: the name below is
            the same link, so it would be heard twice. */}
        <Link href={product.productHref} tabIndex={-1} aria-hidden="true" className={`${photoLinkStyles} ${layoutStyles.photo} ${photoShapeStyles}`}>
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
        {!product.inStock && <span className={outOfStockStyles}>Out of stock</span>}
        <StoreWishlistButton
          storeSlug={product.vendorSlug}
          productSlug={product.productSlug}
          productName={product.name}
          size="small"
          className="absolute! top-2 right-2"
        />
      </div>

      <div className={`${bodyStyles} ${layoutStyles.body}`}>
        <div className="min-w-0 sm:flex-1">
          <h3 className="text-sm leading-snug font-medium text-foreground">
            <Link href={product.productHref} className="line-clamp-2 rounded-xs hover:underline hover:underline-offset-2">{product.name}</Link>
          </h3>
          <p className="mt-1 truncate text-xs text-muted-foreground">
            <span className="sr-only">Sold by </span>
            <Link href={product.vendorHref} className="rounded-xs hover:text-forest hover:underline">{product.vendorName}</Link>
            {product.town && `, ${product.town}`}
          </p>
        </div>

        {/* In a card, mt-auto pushes the price and action to the bottom. */}
        <div className={`flex flex-col gap-3 ${layoutStyles.end}`}>
          {/* The price is first for screen readers and shows last
              (col-reverse), so prices line up across a row. */}
          <p className="flex flex-col-reverse leading-tight whitespace-nowrap">
            <span className="text-base font-bold text-foreground">{product.price}</span>
            {priceNote}
          </p>
          {action}
        </div>
      </div>
    </article>
  );
}
