"use client";

import { useState } from "react";
import { Heart } from "lucide-react";
import { useWishlist } from "@/components/store-website/useWishlist";

// The heart on a product card and a product page (16.27): saves the
// product to the shopper's wishlist for this store, or takes it out.
//
// A toggle button (aria-pressed), so screen readers hear whether it is
// on: "Save Ankara Dress to your wishlist, toggle button, pressed". The
// heart fills with the store's colour when saved. A hidden status line
// says what happened after each press.
//
// Client Component: it reads and changes this store's wishlist.

type StoreWishlistButtonProps = {
  storeSlug: string;
  productSlug: string;
  productName: string;
  /** "small" is a 32px circle, for a small photo. "outline" is a white heart
      on the photo itself, with no circle. The tap area is always the same. */
  size?: "usual" | "small" | "outline";
  /** For layout only (position, outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// A 40px white circle with a light border, and an invisible 44px tap
// area round it (before:). z-10 keeps it above a card's stretched link.
const buttonStyles =
  "relative z-10 inline-flex items-center justify-center rounded-full " +
  "transition-colors duration-150 before:absolute";
const circleStyles = "border border-border bg-surface text-foreground hover:text-store-primary";
const buttonSizes = {
  usual: `${circleStyles} size-10 before:-inset-0.5`,
  small: `${circleStyles} size-8 before:-inset-[7px]`,
  outline: "size-8 text-surface before:-inset-[7px]",
};

// A 20px heart, 16px in a small circle; filled in the store's colour when saved.
// The white heart is lightly filled and has a dark edge, so it can be seen on a
// white photo too.
const heartSizes = {
  usual: "size-5",
  small: "size-4",
  outline:
    "size-6 fill-foreground/15 stroke-[1.75] drop-shadow-[0_0_1.5px_rgb(0_0_0/0.75)] " +
    "transition-transform duration-150 hover:scale-110 motion-reduce:transition-none",
};
const savedHeartStyles = "fill-store-primary text-store-primary";
// On a photo, a saved heart keeps its white line.
const savedOutlineStyles = "fill-store-action!";

export function StoreWishlistButton({
  storeSlug,
  productSlug,
  productName,
  size = "usual",
  className,
}: StoreWishlistButtonProps) {
  const wishlist = useWishlist(storeSlug);
  const isSaved = wishlist.isSaved(productSlug);

  // What the hidden status line says: set only by a press, so nothing is
  // read when the page opens or the saved list loads.
  const [status, setStatus] = useState("");

  function handlePress() {
    if (isSaved) {
      setStatus(`${productName} removed from your wishlist.`);
    } else {
      setStatus(`${productName} saved to your wishlist.`);
    }
    wishlist.toggle(productSlug);
  }

  let buttonClasses = `${buttonStyles} ${buttonSizes[size]}`;
  if (className !== undefined) {
    buttonClasses = `${buttonClasses} ${className}`;
  }

  let heartClasses = heartSizes[size];
  if (isSaved) {
    heartClasses = `${heartClasses} ${size === "outline" ? savedOutlineStyles : savedHeartStyles}`;
  }

  return (
    <>
      <button
        type="button"
        aria-pressed={isSaved}
        aria-label={`Save ${productName} to your wishlist`}
        onClick={handlePress}
        className={buttonClasses}
      >
        <Heart aria-hidden="true" className={heartClasses} />
      </button>
      <span role="status" className="sr-only">
        {status}
      </span>
    </>
  );
}
