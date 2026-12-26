import Link from "next/link";
import { AddToCartButton } from "@/components/marketplace/AddToCartButton";
import { DiscountBadge } from "@/components/marketplace/DiscountBadge";
import {
  ProductAvailability,
  isOutOfStock,
} from "@/components/marketplace/ProductAvailability";
import { ProductImage } from "@/components/marketplace/ProductImage";
import { ProductPrice } from "@/components/marketplace/ProductPrice";
import type { MarketplaceProduct } from "@/lib/types";

// One product in the marketplace grid (4.15): a white card that puts together
// the approved photo (4.10), discount badge (4.11), price (4.12),
// availability (4.13) and add to cart button (4.14).
//
// Not a Client Component itself (PC6): the photo and the button already
// handle the browser side, so the card can sit on any page.

type ProductCardProps = {
  product: MarketplaceProduct;
  /** The product's page. When given, the whole card opens it (PC4).
      Product pages don't exist yet: 4.27 decides the addresses. */
  href?: string;
  /** Called on each tap of the add to cart button. */
  onAdd?: () => void;
  /** Load the photo first, for the top row of the grid. */
  preloadImage?: boolean;
  /** The photo's sizes, so the grid (4.16) can pass its exact column widths. */
  imageSizes?: string;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// The card (PC1): white, 12px corners, 1px light border. flex-col and h-full
// let it stretch to its grid row, so the buttons line up (PC2).
// overflow-hidden clips the photo to the corners.
const cardStyles =
  "relative flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface";

// When the card is a link (PC4): the border darkens on hover, and the
// keyboard focus ring goes round the whole card instead of the name.
const linkedCardStyles =
  "transition-colors duration-150 hover:border-input " +
  "has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 " +
  "has-[a:focus-visible]:outline-primary";

// The body under the photo: 12px padding. flex-1 fills the rest of the card,
// so the button can be pinned to the bottom.
const bodyStyles = "flex flex-1 flex-col p-3";

// Product name (PC1): 14px medium near black, at most 2 lines, then "…".
const nameStyles = "line-clamp-2 text-sm leading-5 font-medium text-foreground";

// The link on the name (PC4): its invisible layer stretches over the whole
// card, so a tap anywhere opens the product. The card shows the focus ring.
const nameLinkStyles = "after:absolute after:inset-0 focus-visible:outline-none";

// Business name (PC1): 12px muted, one line, 2px under the name.
const businessStyles = "mt-0.5 truncate text-xs leading-4 text-muted-foreground";

// Pins the button to the bottom of the card, at least 12px below (PC2).
const buttonAreaStyles = "mt-auto pt-3";

// ── Component ────────────────────────────────────────────────

export function ProductCard({
  product,
  href,
  onAdd,
  preloadImage = false,
  imageSizes,
  className,
}: ProductCardProps) {
  const cardClasses = [cardStyles, href ? linkedCardStyles : "", className]
    .filter(Boolean)
    .join(" ");

  return (
    <article className={cardClasses}>
      {/* The photo is skipped by screen readers (alt=""), because the name
          is read straight after it (PC5). The badge shows only for a real
          discount, and is hidden from screen readers too: it comes before
          the name, so it would sound like part of the previous card, and the
          price already says "GH₵248.00, was GH₵310.00". */}
      <ProductImage
        src={product.imageSrc}
        alt=""
        sizes={imageSizes}
        preload={preloadImage}
      >
        <div aria-hidden="true">
          <DiscountBadge
            originalPrice={product.originalPrice}
            currentPrice={product.price}
          />
        </div>
      </ProductImage>

      <div className={bodyStyles}>
        {/* A level 3 heading, so shoppers can jump between products (PC5). */}
        <h3 className={nameStyles}>
          {href ? (
            <Link href={href} className={nameLinkStyles}>
              {product.name}
            </Link>
          ) : (
            product.name
          )}
        </h3>

        {product.businessName && (
          <p className={businessStyles}>{product.businessName}</p>
        )}

        <ProductPrice
          currentPrice={product.price}
          originalPrice={product.originalPrice}
          className="mt-2"
        />

        <ProductAvailability stockCount={product.stockCount} className="mt-1" />

        <div className={buttonAreaStyles}>
          {/* z-10 keeps the button above the name's stretched link, so it
              adds to the cart instead of opening the product (PC4).
              Disabled by the same rule the label uses (PC3). */}
          <AddToCartButton
            productName={product.name}
            onAdd={onAdd}
            disabled={isOutOfStock(product.stockCount)}
            className="z-10"
          />
        </div>
      </div>
    </article>
  );
}
