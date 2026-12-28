import { useRef, useState, type RefObject } from "react";
import { useCart, useCartRestored, type StoreCart } from "@/components/cart/useCart";

// What every store's cart page does, whatever it looks like: it waits for the
// saved cart, and it tells screen readers when something is taken out.
// Shared by CartPageAssembly and Tech's own cart (19.1).
//
// A React hook, used by Client Components.

export type CartPage = {
  cart: StoreCart;
  /** False until the saved cart has been read (11.21). */
  isRestored: boolean;
  /** For the page's heading, with tabIndex={-1}. The focus goes there when the
      pressed button disappears with its item. */
  headingRef: RefObject<HTMLHeadingElement | null>;
  /** What screen readers are told, in a role="status" box. */
  announcement: string;
  /** Call after an item is taken out, with its name. */
  handleRemoved: (name: string) => void;
  clearCart: () => void;
};

export function useCartPage(storeSlug: string, place: "cart" | "bag"): CartPage {
  const cart = useCart(storeSlug);
  const isRestored = useCartRestored();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [announcement, setAnnouncement] = useState("");

  function sayAndFocusHeading(message: string) {
    setAnnouncement(message);
    headingRef.current?.focus();
  }

  return {
    cart,
    isRestored,
    headingRef,
    announcement,
    handleRemoved: (name) => sayAndFocusHeading(`Removed ${name} from your ${place}.`),
    clearCart: () => {
      cart.clearCart();
      sayAndFocusHeading(`Your ${place} is now empty.`);
    },
  };
}
