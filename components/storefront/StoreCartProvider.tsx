"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { largestQuantity } from "@/lib/storefront";
import type { StorefrontCartLine } from "@/lib/types";

// The shopper's cart on one store's pages (SV10). The store's layout wraps
// both the store page and its product pages in this, so the cart stays
// when the shopper moves between them. Each store has its own cart.
//
// The cart lives only while the page is open: a reload empties it, like
// the marketplace bag. Nothing is sent anywhere until the shopper sends
// the order on WhatsApp.
//
// Client Component: it keeps state.

type StoreCart = {
  lines: StorefrontCartLine[];
  /** All items, counting quantities: 2 dresses and 1 top is 3. */
  itemCount: number;
  /** Whether the cart dialog is open. */
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  /** Adds a line, or adds to its quantity when the same product and option
      are already in the cart. Never above the largest quantity (SV16). */
  addLine: (line: StorefrontCartLine) => void;
  /** Sets one line's quantity, from 1 to the largest quantity. */
  setLineQuantity: (lineId: string, quantity: number) => void;
  removeLine: (lineId: string) => void;
  clearCart: () => void;
};

const StoreCartContext = createContext<StoreCart | null>(null);

// Keeps a quantity between 1 and the largest quantity.
function keepInRange(quantity: number): number {
  if (quantity < 1) {
    return 1;
  }
  if (quantity > largestQuantity) {
    return largestQuantity;
  }
  return quantity;
}

export function StoreCartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<StorefrontCartLine[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  let itemCount = 0;
  for (const line of lines) {
    itemCount += line.quantity;
  }

  function addLine(newLine: StorefrontCartLine) {
    setLines((current) => {
      const existing = current.find((line) => line.id === newLine.id);
      if (existing === undefined) {
        return [
          ...current,
          { ...newLine, quantity: keepInRange(newLine.quantity) },
        ];
      }
      return current.map((line) => {
        if (line.id !== newLine.id) {
          return line;
        }
        return {
          ...line,
          quantity: keepInRange(line.quantity + newLine.quantity),
        };
      });
    });
  }

  function setLineQuantity(lineId: string, quantity: number) {
    setLines((current) =>
      current.map((line) => {
        if (line.id !== lineId) {
          return line;
        }
        return { ...line, quantity: keepInRange(quantity) };
      }),
    );
  }

  function removeLine(lineId: string) {
    setLines((current) => current.filter((line) => line.id !== lineId));
  }

  const cart: StoreCart = {
    lines,
    itemCount,
    isOpen,
    openCart: () => setIsOpen(true),
    closeCart: () => setIsOpen(false),
    addLine,
    setLineQuantity,
    removeLine,
    clearCart: () => setLines([]),
  };

  return (
    <StoreCartContext.Provider value={cart}>{children}</StoreCartContext.Provider>
  );
}

/** The store's cart, for parts inside StoreCartProvider. */
export function useStoreCart(): StoreCart {
  const cart = useContext(StoreCartContext);
  if (cart === null) {
    throw new Error("useStoreCart must be used inside StoreCartProvider.");
  }
  return cart;
}
