"use client";

import Link from "next/link";
import { useCart } from "@/components/cart/useCart";
import { AddToCartButton } from "@/components/marketplace/AddToCartButton";
import type { StoreProductCard } from "@/lib/types";

// The button of a product on a Tech or Artisan store: "Add to
// cart", or a link to the product's page when there is something to choose.
//
// Client Component: it uses the store's cart.

type StoreBuyButtonProps = {
  card: StoreProductCard;
  storeSlug: string;
  /** Defaults to "outline", the quieter one. */
  look?: "solid" | "outline";
  /** For layout only (outer spacing). */
  className?: string;
};

// 40px tall, with room to tap 3px above and below. It stands above the link
// that covers a whole card.
const chooseStyles =
  "relative z-10 inline-flex h-10 w-full items-center justify-center rounded-control " +
  "border px-3 text-sm font-semibold whitespace-nowrap transition-colors duration-150 " +
  "before:absolute before:inset-x-0 before:-inset-y-[3px]";
const chooseLooks = {
  solid: "border-transparent bg-store-action text-surface hover:bg-store-action-hover",
  outline:
    "border-foreground/30 text-foreground hover:border-store-action hover:bg-store-action " +
    "hover:text-surface",
};

export function StoreBuyButton({
  card,
  storeSlug,
  look = "outline",
  className = "",
}: StoreBuyButtonProps) {
  const cart = useCart(storeSlug);

  if (card.hasOptions && !card.outOfStock) {
    const hasSizes = card.sizeOptions !== undefined && card.sizeOptions.length > 0;
    const words = hasSizes ? "Choose a size" : "Choose options";
    return (
      <Link
        href={card.href}
        aria-label={`${words}, ${card.name}`}
        className={`${chooseStyles} ${chooseLooks[look]} ${className}`}
      >
        {words}
      </Link>
    );
  }
  return (
    <AddToCartButton
      productName={card.name}
      onAdd={() => cart.addItem(card.cartItem)}
      disabled={card.outOfStock}
      look={look}
      className={`z-10 ${className}`}
    />
  );
}
