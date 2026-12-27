"use client";

// A product card in the marketplace catalog, on the product page's rows and
// on Favorites: a square photo, name, store, price and a full width action.
// In the catalog's list view the photo is on the left and the rest beside it.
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

import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ImageOff } from "lucide-react";
import { StoreWishlistButton } from "@/components/store-website/StoreWishlistButton";
import type { MarketplaceCardProduct, QuickAdd } from "@/lib/types";
import { CardCartButton } from "./CardCartButton";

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

// The card: a white box with a light edge and a soft shadow that grows on
// hover. h-full: cards in one grid row stretch to the same height.
const cardStyles = "flex h-full min-w-0 rounded-xl border border-border bg-surface shadow-xs hover:shadow-md";

// The two layouts. A row's photo keeps its own width, and from 640px the
// price and action move to a column at the end.
const layouts = {
  card: {
    card: "flex-col",
    photo: "rounded-t-xl",
    body: "flex-col p-3 sm:p-3.5",
    end: "mt-auto pt-3",
  },
  row: {
    card: "flex-row",
    // As tall as the words beside it, and never less than square.
    photo: "h-full min-h-32 w-32 rounded-l-xl sm:min-h-44 sm:w-44",
    body: "flex-col p-3 sm:flex-row sm:items-center sm:gap-6 sm:p-5",
    end: "mt-auto pt-2 sm:mt-0 sm:w-48 sm:shrink-0 sm:pt-0",
  },
};

// The photo area: sand behind photos that do not fill it.
const photoLinkStyles = "relative block overflow-hidden bg-[#f7f7f5]";
const photoShapes = { square: "aspect-square", wide: "aspect-[1.15]" };

// The photo zooms in a little on hover, unless the device asks for less motion.
const photoStyles = "object-cover transition-transform duration-200 hover:scale-105 motion-reduce:transform-none";

// "No photo": a grey icon and words, centred in the photo area.
const noPhotoStyles = "absolute inset-0 flex flex-col items-center justify-center gap-1 text-xs text-muted-foreground";

// Badges in the photo's top left corner.
const outOfStockBadgeStyles =
  "absolute top-2 left-2 rounded-full bg-surface px-2 py-1 text-xs font-bold text-foreground shadow-xs";
const smallBadgeStyles = "absolute top-2.5 left-2.5 rounded-md px-2 py-1 text-xs leading-none font-bold";
const highlightColours = {
  "Best seller": "bg-gold text-foreground",
  New: "bg-order text-surface",
};

// The words beside or under the photo.
const bodyStyles = "flex min-w-0 flex-1";

// The prices, one above the other in every card, as on HomeProductCard: the
// price to pay is first for screen readers and shows last (col-reverse), so
// it lines up across a row where only some cards have an old price.
const pricesStyles = "flex flex-col-reverse whitespace-nowrap leading-tight";

// "Choose options": white with a green edge, the same size as the yellow
// "Add to cart" (CardCartButton) with the same 44px tap area.
const optionsStyles =
  "relative grid min-h-10 w-full place-items-center rounded-lg border border-forest px-1 " +
  "text-[13px] font-bold text-forest hover:bg-primary-soft before:absolute before:-inset-0.5";

export function MarketplaceProductCard({
  product,
  onAddToBag,
  preloadImage = false,
  photoShape = "square",
  layout = "card",
}: MarketplaceProductCardProps) {
  const layoutStyles = layouts[layout];
  const photoShapeStyles = layout === "card" ? photoShapes[photoShape] : "";

  // ── The badge in the photo's corner ──
  let badge: ReactNode = null;
  if (!product.inStock) {
    badge = <span className={outOfStockBadgeStyles}>Out of stock</span>;
  } else if (product.discountPercent) {
    badge = (
      <span className={`${smallBadgeStyles} bg-sale text-surface`}>
        <span className="sr-only">Discount </span>-{product.discountPercent}%
      </span>
    );
  } else if (product.highlight) {
    badge = (
      <span className={`${smallBadgeStyles} ${highlightColours[product.highlight]}`}>{product.highlight}</span>
    );
  }

  // ── The action (see the table at the top of this file) ──
  const quickAdd = product.inStock ? product.quickAdd : undefined;
  let action = <CardCartButton productName={product.name} quickAdd={quickAdd} onAdd={onAddToBag} />;
  if (product.inStock && product.quickAdd === undefined) {
    action = (
      <Link
        href={product.productHref}
        aria-label={`Choose options for ${product.name}`}
        className={optionsStyles}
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
        {badge}
        <div className="absolute top-1.5 right-1.5">
          {/* size-8!: the ! overrides the wishlist button's own larger size. */}
          <StoreWishlistButton storeSlug={product.vendorSlug} productSlug={product.productSlug} productName={product.name} className="size-8! [&>svg]:size-4" />
        </div>
      </div>

      <div className={`${bodyStyles} ${layoutStyles.body}`}>
        <div className="min-w-0 sm:flex-1">
          <h3 className="font-heading text-sm leading-snug font-bold text-foreground sm:text-[15px]">
            <Link href={product.productHref} className="line-clamp-2 rounded-xs hover:underline hover:underline-offset-2">{product.name}</Link>
          </h3>
          {/* relative keeps the hidden "Sold by" inside the card, so it can't
              widen a page whose cards scroll sideways. */}
          <p className="relative mt-1 truncate text-xs text-muted-foreground">
            <span className="max-sm:sr-only">Sold by </span>
            <Link href={product.vendorHref} className="rounded-xs hover:text-forest hover:underline">{product.vendorName}</Link>
            {product.town && `, ${product.town}`}
          </p>
        </div>

        {/* In a card, mt-auto pushes the price and action to the bottom. */}
        <div className={`flex flex-col gap-2.5 ${layoutStyles.end}`}>
          <p className={pricesStyles}>
            <span className="text-base font-extrabold text-forest sm:text-[17px]">{product.price}</span>
            {product.originalPrice && <del className="text-xs text-muted-foreground">{product.originalPrice}</del>}
          </p>
          {action}
        </div>
      </div>
    </article>
  );
}
