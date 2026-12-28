"use client";

import { useEffect, useRef, useState } from "react";
import type { QuickAdd } from "@/lib/types";

// The outlined "Add to cart" button on every marketplace product card. After a
// tap it says "Added to cart" for a moment.

type CardCartButtonProps = {
  productName: string;
  /** What goes in the cart. Without it the button is grey and does nothing. */
  quickAdd?: QuickAdd;
  onAdd: (quickAdd: QuickAdd) => void;
};

// How long "Added to cart" shows.
const addedMessageMs = 1100;

/** White with a thin green edge, full width and 40px tall, with an invisible
    44px tap area (before:). The cards' links that order or choose options have
    it too, so every card in a row has the same button. */
export const outlinedCardButton =
  "relative inline-flex min-h-10 w-full items-center justify-center gap-1.5 rounded-md border border-forest/45 px-1 " +
  "text-[13px] font-semibold whitespace-nowrap text-forest transition-colors before:absolute before:-inset-0.5 " +
  "not-disabled:hover:border-forest not-disabled:hover:bg-primary-soft " +
  "disabled:border-border disabled:text-muted-foreground max-[359px]:text-[11px] lg:max-xl:text-xs";

export function CardCartButton({ productName, quickAdd, onAdd }: CardCartButtonProps) {
  const [justAdded, setJustAdded] = useState(false);
  const resetTimer = useRef<number>(undefined);

  // Stop the timer if the card leaves the page before it ends.
  useEffect(() => () => window.clearTimeout(resetTimer.current), []);

  function handleAdd() {
    if (quickAdd === undefined) {
      return;
    }
    onAdd(quickAdd);
    setJustAdded(true);
    window.clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => setJustAdded(false), addedMessageMs);
  }

  let words = "Add to cart";
  let name = `Add ${productName} to cart`;
  if (justAdded) {
    words = "Added to cart";
    name = `${productName} added to cart`;
  }

  return (
    <button
      type="button"
      disabled={quickAdd === undefined}
      onClick={handleAdd}
      aria-label={name}
      className={outlinedCardButton}
    >
      {words}
    </button>
  );
}
