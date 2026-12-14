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
  /** For layout only (position, outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// A 40px white circle with a light border, and an invisible 44px tap
// area round it (before:). z-10 keeps it above a card's stretched link.
const buttonStyles =
  "relative z-10 inline-flex size-10 items-center justify-center rounded-full " +
  "border border-border bg-surface text-foreground transition-colors duration-150 " +
  "hover:text-store-primary before:absolute before:-inset-0.5";

// 20px heart; filled in the store's colour when saved.
const heartStyles = "size-5";
const savedHeartStyles = "size-5 fill-store-primary text-store-primary";

export function StoreWishlistButton({
  storeSlug,
  productSlug,
  productName,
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

  let buttonClasses = buttonStyles;
  if (className !== undefined) {
    buttonClasses = `${buttonStyles} ${className}`;
  }

  let heartClasses = heartStyles;
  if (isSaved) {
    heartClasses = savedHeartStyles;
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
