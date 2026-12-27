"use client";

import { useEffect, useRef, useState } from "react";
import { ShoppingCart } from "lucide-react";
import type { QuickAdd } from "@/lib/types";

// The yellow "Add to cart" button on a marketplace product card. After a tap
// it says "Added to cart" for a moment.

type CardCartButtonProps = {
  productName: string;
  /** What goes in the cart. Without it the button is grey and does nothing. */
  quickAdd?: QuickAdd;
  onAdd: (quickAdd: QuickAdd) => void;
};

// How long "Added to cart" shows.
const addedMessageMs = 1100;

// Yellow, full width and 40px tall, with an invisible 44px tap area (before:).
const buttonStyles =
  "relative inline-flex min-h-10 w-full items-center justify-center gap-1.5 rounded-lg px-1 " +
  "bg-gold text-[13px] font-bold whitespace-nowrap text-foreground transition-colors " +
  "before:absolute before:-inset-0.5 enabled:hover:bg-gold-hover " +
  "disabled:bg-muted disabled:text-muted-foreground";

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
      className={buttonStyles}
    >
      {/* No room for the icon on a narrow card. */}
      <ShoppingCart aria-hidden="true" className="size-4 shrink-0 max-[359px]:hidden" /> {words}
    </button>
  );
}
