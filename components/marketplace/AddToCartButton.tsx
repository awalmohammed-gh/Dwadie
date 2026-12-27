"use client";

// The button at the bottom of a product card (4.14): a shopping bag and
// "Add to cart" on dark green, as wide as the card.
//
// Client Component (AC5): it responds to taps and shows "Added" for 2 seconds
// afterwards (AC4). There is no real cart yet: a tap calls onAdd, and 4.27
// decides how it connects to the cart and the header's cart count.
//
// A new component rather than the approved Button (AC1): Button is 48px tall
// with wider padding, and its classes can't be shrunk cleanly from outside.
// This copies Button's primary colours and leaves Button unchanged.
//
// showIcon (16.49): a store website's cards show the words alone, for a
// quieter card. Everywhere else keeps the icon.

import { useEffect, useRef, useState } from "react";
import { Check, ShoppingBag } from "lucide-react";

type AddToCartButtonProps = {
  /** The product's name. Screen readers hear "Add to cart, Ankara Dress",
      so a grid of buttons can be told apart (AC3). */
  productName: string;
  /** Called on each tap. */
  onAdd?: () => void;
  /** Out of stock: grey, can't be tapped or reached with Tab (AC2). */
  disabled?: boolean;
  /** Show the bag (and the tick once added). On by default. */
  showIcon?: boolean;
  /** "solid" is filled with the main colour. "outline" (17.32) is quieter,
      for the Boutique design, and fills on hover. */
  look?: "solid" | "outline";
  /** What the shop calls it: "Add to cart", or "Add to bag" (17.35). */
  place?: "cart" | "bag";
  /** For layout only (outer spacing). */
  className?: string;
};

// How long "Added" shows after a tap (AC4).
const confirmationTime = 2000;

// ── Styles ───────────────────────────────────────────────────

// Shape (AC1): 40px tall, as wide as the card, 10px corners, a 16px icon and
// 14px semibold words 6px apart, on one line. The transparent border becomes
// an outline in Windows high contrast, where backgrounds are removed.
const buttonStyles =
  "relative inline-flex h-10 w-full items-center justify-center gap-1.5 " +
  "rounded-control border px-3 " +
  "text-sm font-semibold whitespace-nowrap transition-colors duration-150";

// Tap area (AC1): an invisible layer 3px above and below. It is measured from
// inside the 1px border, so 38 + 3 + 3 = 44px.
const tapAreaStyles = "before:absolute before:inset-x-0 before:-inset-y-[3px]";

// Ready (AC1): dark green with white words (11.74:1), darker green on hover
// and press. Keyboard focus uses the standard dark green ring (11.74:1 on a
// white card): the ring sits 2px outside the button, on the card, where a
// lime ring would be too faint (1.24:1).
const enabledStyles =
  "border-transparent bg-primary text-surface hover:bg-primary-hover active:bg-primary-hover";

// Ready, outlined: near black words and a grey line, filled on hover.
const outlineStyles =
  "border-foreground/30 text-foreground hover:border-primary hover:bg-primary hover:text-surface";

// Disabled (AC2): pale grey with muted words (4.92:1). Grey reads more plainly
// as "not available" than a faded green.
const disabledStyles = "border-transparent bg-muted text-muted-foreground";

const iconStyles = "size-4 shrink-0";

// ── Component ────────────────────────────────────────────────

export function AddToCartButton({
  productName,
  onAdd,
  disabled = false,
  showIcon = true,
  look = "solid",
  place = "cart",
  className,
}: AddToCartButtonProps) {
  // Whether "Added" is showing (AC4).
  const [isShowingAdded, setIsShowingAdded] = useState(false);
  // The timer that puts "Add to cart" back, so a new tap can restart it.
  const timerRef = useRef<number | null>(null);

  // Clear the timer if the button leaves the page while "Added" shows.
  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  function handleClick() {
    onAdd?.();
    setIsShowingAdded(true);

    // Each tap restarts the 2 seconds.
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setIsShowingAdded(false);
    }, confirmationTime);
  }

  // A disabled button never shows "Added".
  const showAdded = isShowingAdded && !disabled;

  let colourStyles = enabledStyles;
  if (look === "outline") {
    colourStyles = outlineStyles;
  }
  if (disabled) {
    colourStyles = disabledStyles;
  }

  // What screen readers hear (AC3): the visible words first, so voice control
  // users can still say "click Add to cart", then the product name, so a grid
  // of buttons can be told apart.
  const visibleWords = showAdded ? "Added" : `Add to ${place}`;
  const accessibleName = `${visibleWords}, ${productName}`;
  const buttonClasses = [buttonStyles, tapAreaStyles, colourStyles, className]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      <button
        type="button"
        disabled={disabled}
        aria-label={accessibleName}
        onClick={handleClick}
        className={buttonClasses}
      >
        {showIcon && showAdded && <Check className={iconStyles} aria-hidden="true" />}
        {showIcon && !showAdded && <ShoppingBag className={iconStyles} aria-hidden="true" />}

        {visibleWords}
      </button>

      {/* Screen readers hear "Ankara Dress added to cart" after a tap (AC4). */}
      <span role="status" className="sr-only">
        {showAdded ? `${productName} added to ${place}` : ""}
      </span>
    </>
  );
}
