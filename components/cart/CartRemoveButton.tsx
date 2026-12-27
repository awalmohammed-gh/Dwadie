"use client";

import { Trash2 } from "lucide-react";
import { useCart } from "@/components/cart/useCart";
import { itemName } from "@/lib/cart";
import type { CartItem } from "@/lib/types";

// Takes one item out of the cart (11.7): a bin icon in a 44px square, grey
// until hovered, then red, so it doesn't compete with the order button.
//
// The button disappears with its item, so the page is told (onRemoved) to
// say what was removed and to move the keyboard focus somewhere sensible.
//
// Client Component: it changes the cart.

type CartRemoveButtonProps = {
  /** The store whose cart this item is in. */
  storeSlug: string;
  item: CartItem;
  /** Called after the item is taken out, with its name, e.g.
      "Ankara Dress (M)". */
  onRemoved?: (name: string) => void;
  /** What the page calls it: "cart", "bag" (17.35) or "basket" (17.41). */
  place?: "cart" | "bag" | "basket";
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// A 44px square with 10px corners. Grey icon; on hover or press, red icon
// on a pale red square. The focus outline is the site's usual green one.
const buttonStyles =
  "inline-flex size-11 shrink-0 items-center justify-center rounded-control " +
  "text-muted-foreground transition-colors duration-150 " +
  "hover:bg-error-soft hover:text-error active:bg-error-soft active:text-error";

// 20px icon.
const iconStyles = "size-5";

export function CartRemoveButton({
  storeSlug,
  item,
  onRemoved,
  place = "cart",
  className,
}: CartRemoveButtonProps) {
  const cart = useCart(storeSlug);
  const name = itemName(item);

  function removeFromCart() {
    cart.removeItem(item.id);
    onRemoved?.(name);
  }

  let buttonClasses = buttonStyles;
  if (className !== undefined) {
    buttonClasses = `${buttonStyles} ${className}`;
  }

  return (
    <button
      type="button"
      onClick={removeFromCart}
      aria-label={`Remove ${name} from your ${place}`}
      className={buttonClasses}
    >
      <Trash2 aria-hidden="true" className={iconStyles} />
    </button>
  );
}
