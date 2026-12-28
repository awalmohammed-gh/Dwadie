import { useState } from "react";
import { useCart } from "@/components/cart/useCart";
import { itemName } from "@/lib/cart";
import { backInStockMessage } from "@/lib/storefront";
import type { CartItem, StorefrontStore } from "@/lib/types";
import { buildOrderMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

// What the buttons on a product's page do (10.24, SV16), whatever they look
// like. Shared by ProductDetailActions and Tech's own buttons (19.1).
//
// A React hook, used by Client Components.

type ProductActionsInput = {
  store: StorefrontStore;
  /** The item as it would go in the cart: product, option, price, quantity. */
  line: CartItem;
  /** Why it can't be bought. Leave out when it can. */
  unavailableReason?: string;
  /** What the store calls it. */
  place: "cart" | "bag";
};

export type ProductActions = {
  canBuy: boolean;
  addToCart: () => void;
  /** "Added 1 x Smartwatch to your cart.", or "" before anything is added. */
  addedText: string;
  /** Orders this item on WhatsApp, or asks whether it will be back when it
      can't be bought. Left out when the store's number can't be used. */
  whatsAppHref?: string;
  whatsAppText: string;
};

export function useProductActions({
  store,
  line,
  unavailableReason,
  place,
}: ProductActionsInput): ProductActions {
  const cart = useCart(store.slug);

  // The last thing added from this page. The message shows only while the
  // same option is chosen, so it never describes a different size.
  const [lastAdded, setLastAdded] = useState<{ lineId: string; text: string }>();

  const canBuy = unavailableReason === undefined;
  const message = canBuy
    ? buildOrderMessage({ storeName: store.name, items: [line] })
    : backInStockMessage(store, itemName(line));

  function addToCart() {
    cart.addItem(line);
    setLastAdded({
      lineId: line.id,
      text: `Added ${line.quantity} x ${itemName(line)} to your ${place}.`,
    });
  }

  return {
    canBuy,
    addToCart,
    addedText: lastAdded?.lineId === line.id ? lastAdded.text : "",
    whatsAppHref: buildWhatsAppUrl(store.whatsAppNumber, message),
    whatsAppText: canBuy ? "Order on WhatsApp" : "Ask on WhatsApp",
  };
}
