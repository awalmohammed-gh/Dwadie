"use client";

import { useRef } from "react";
import Link from "next/link";
import { Minus, Plus } from "lucide-react";
import { useCart } from "@/components/cart/useCart";
import { StoreProductPhoto } from "@/components/store-website/StoreProductPhoto";
import { StoreWishlistButton } from "@/components/store-website/StoreWishlistButton";
import { FreshShelfLabel } from "@/components/store-website/fresh/FreshShelfLabel";
import { largestQuantity } from "@/lib/cart";
import { nameWithoutSize } from "@/lib/store-catalog";
import type { StoreProductCard } from "@/lib/types";

// A product of a Fresh store (17.61), as on a supermarket's shelf: its photo
// stands on the shelf, the label on the shelf's edge says the price and what that
// is per kilo, and under it are the name and a button that adds it. Once it is
// in the cart, plus and minus change how many without leaving the page.
//
// There is no box round a product. Side by side (freshShelvesStyles), the labels
// join into one long edge.
//
// Used on the homepage, in the shop and in every list of products.
//
// Client Component: it reads and changes the cart and the wishlist.

type FreshProductCardProps = {
  card: StoreProductCard;
  storeSlug: string;
  /** How wide the photo is shown, for the browser to pick a file size. */
  imageSizes: string;
};

// ── Styles ───────────────────────────────────────────────────

// @container: the photo and the label fit the width of the card.
const cardStyles =
  "group @container relative flex h-full flex-col has-[h3_a:focus-visible]:outline-2 " +
  "has-[h3_a:focus-visible]:outline-offset-2 has-[h3_a:focus-visible]:outline-store-primary";
const photoAreaStyles = "px-1.5 sm:px-2";
const photoStyles =
  "relative aspect-square overflow-hidden rounded-t-md bg-store-band/60 @min-[19rem]:aspect-4/3";

// Always the height of two lines, so the labels and the buttons of a row are
// level.
const nameStyles =
  "line-clamp-2 h-10 font-heading text-[15px] leading-5 font-bold wrap-break-word text-foreground " +
  "underline-offset-3 group-hover:underline lg:text-base lg:leading-5";
const wholeCardLinkStyles = "after:absolute after:inset-0 focus-visible:outline-none";

// Outlined, so that what is in the cart stands out: its plus and minus are solid.
const buttonStyles =
  "flex h-11 w-full items-center justify-center gap-1.5 rounded-lg text-[15px] font-bold " +
  "transition-colors duration-150";
const addStyles =
  `${buttonStyles} border border-store-primary text-store-primary ` +
  "hover:bg-store-primary hover:text-surface";
const soldOutStyles = `${buttonStyles} bg-muted text-muted-foreground`;

// Plus and minus stand at the two ends of the same space as the button.
const quantityStyles = "flex items-center justify-between rounded-lg bg-store-band";
const stepStyles =
  "grid size-11 shrink-0 place-items-center rounded-lg bg-store-primary text-surface " +
  "transition-colors duration-150 hover:bg-store-primary-hover " +
  "aria-disabled:cursor-not-allowed aria-disabled:opacity-45";

export function FreshProductCard({ card, storeSlug, imageSizes }: FreshProductCardProps) {
  // The label says the size, so the name doesn't have to.
  const name = card.unitLabel === undefined ? card.name : nameWithoutSize(card.name);

  return (
    <article className={cardStyles}>
      <div className={photoAreaStyles}>
        <div className={photoStyles}>
          <StoreProductPhoto card={card} imageSizes={imageSizes} />
          <StoreWishlistButton
            storeSlug={storeSlug}
            productSlug={card.slug}
            productName={card.name}
            className="absolute! top-2 right-2"
          />
        </div>
      </div>

      <FreshShelfLabel card={card} />
      <h3 className="px-1.5 pt-2.5 sm:px-2">
        <Link href={card.href} className={wholeCardLinkStyles}>
          <span className={nameStyles}>{name}</span>
        </Link>
      </h3>
      <div className="relative z-10 px-1.5 pt-2.5 sm:px-2">
        <CardAction card={card} storeSlug={storeSlug} />
      </div>
    </article>
  );
}

/** What can be done with the product: add it, change how many, or choose a size
    or colour on its page first. */
function CardAction({ card, storeSlug }: { card: StoreProductCard; storeSlug: string }) {
  const cart = useCart(storeSlug);
  const plusRef = useRef<HTMLButtonElement>(null);

  if (card.outOfStock) {
    return <p className={soldOutStyles}>Out of stock</p>;
  }
  if (card.hasOptions) {
    return (
      <Link href={card.href} aria-label={`Select options, ${card.name}`} className={addStyles}>
        Select options
      </Link>
    );
  }

  const { cartItem } = card;
  const quantity = cart.items.find(({ id }) => id === cartItem.id)?.quantity ?? 0;
  const isInCart = quantity > 0;
  const isAtMost = quantity >= largestQuantity;

  function addOne() {
    if (!isAtMost) {
      cart.addItem({ ...cartItem, quantity: 1 });
    }
  }

  function takeOne() {
    if (quantity > 1) {
      cart.setQuantity(cartItem.id, quantity - 1);
      return;
    }
    // The minus button goes away with the last one, so the keyboard moves on.
    plusRef.current?.focus();
    cart.removeItem(cartItem.id);
  }

  // Plus is the "Add to cart" button made small, not another one, so a keyboard
  // that pressed it stays on it.
  return (
    <div
      role={isInCart ? "group" : undefined}
      aria-label={isInCart ? `Quantity for ${card.name}` : undefined}
      className={isInCart ? quantityStyles : undefined}
    >
      {isInCart && (
        <button
          type="button"
          onClick={takeOne}
          aria-label={`Decrease quantity of ${card.name}`}
          className={stepStyles}
        >
          <Minus aria-hidden="true" className="size-4.5" />
        </button>
      )}
      <span role="status" className="text-base font-extrabold tabular-nums">
        {isInCart && quantity}
        {isInCart && <span className="sr-only"> in cart</span>}
      </span>
      <button
        ref={plusRef}
        type="button"
        onClick={addOne}
        aria-disabled={isAtMost}
        aria-label={isInCart ? `Increase quantity of ${card.name}` : `Add to Cart, ${card.name}`}
        className={isInCart ? stepStyles : addStyles}
      >
        <Plus aria-hidden="true" strokeWidth={2.5} className="size-4.5" />
        {!isInCart && "Add to Cart"}
      </button>
    </div>
  );
}
