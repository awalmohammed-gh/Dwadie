"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { CircleCheck } from "lucide-react";
import { useCart } from "@/components/cart/useCart";
import { StoreWhatsAppButton } from "@/components/storefront/StoreWhatsAppButton";
import { Button } from "@/components/ui/Button";
import { itemName } from "@/lib/cart";
import { backInStockMessage, storefrontCartHref } from "@/lib/storefront";
import { buildOrderMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import type { CartItem, StorefrontStore } from "@/lib/types";

// The product page's two actions (10.24, SV16):
//
//   Add to cart        puts the chosen option and quantity in the store's
//                      cart, and says so with a "View cart" link
//   Order on WhatsApp  opens WhatsApp with just this item typed in, for the
//                      shopper to send to the store (CA5)
//
// When the product or the chosen option can't be bought, Add to cart is
// off, a short note says why, and the WhatsApp button asks the store
// whether it will be back instead.
//
// Client Component: it changes the cart.

type ProductDetailActionsProps = {
  store: StorefrontStore;
  /** The item as it would go in the cart: product, option, price, quantity. */
  line: CartItem;
  /** Why it can't be bought, e.g. "Out of stock". Leave out when it can. */
  unavailableReason?: string;
  /** The quantity, on the same line as "Add to cart" (17.32). */
  quantityControl?: ReactNode;
  /** What the store calls it: "bag" in a Boutique store (17.56). */
  place?: "cart" | "bag";
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// The quantity with "Add to cart" beside it, then WhatsApp on a line of its
// own, all 12px apart.
const buyRow = "flex items-center gap-3";
const addButtonWidth = "min-w-0 flex-1";
const whatsAppWidth = "mt-3 w-full";

// Why it can't be bought: 14px semibold amber-brown, above the buttons.
const unavailableStyles = "mb-3 text-sm font-semibold text-warning-strong";

// The "Added" message under the buttons: a pale green row with a check,
// the sentence and a "View cart" text link.
const addedRow =
  "mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 rounded-control bg-primary-soft " +
  "px-3 py-2 text-sm text-primary";
const addedIconStyles = "size-4 shrink-0";
const viewCartStyles =
  "inline-flex min-h-11 items-center font-semibold underline underline-offset-4 " +
  "hover:text-primary-hover";

export function ProductDetailActions({
  store,
  line,
  unavailableReason,
  quantityControl,
  place = "cart",
  className,
}: ProductDetailActionsProps) {
  const cart = useCart(store.slug);

  // The last thing added from this page. The message shows only while the
  // same option is chosen, so it never describes a different size.
  const [lastAdded, setLastAdded] = useState<{
    lineId: string;
    text: string;
  } | null>(null);

  const canBuy = unavailableReason === undefined;

  function addToCart() {
    cart.addItem(line);
    setLastAdded({
      lineId: line.id,
      text: `Added ${line.quantity} x ${itemName(line)} to your ${place}.`,
    });
  }

  // The WhatsApp button orders this item, or asks about it when it can't
  // be bought. No button when the store's number can't be used.
  let whatsAppMessage = buildOrderMessage({ storeName: store.name, items: [line] });
  let whatsAppText = "Order on WhatsApp";
  if (!canBuy) {
    whatsAppMessage = backInStockMessage(store, itemName(line));
    whatsAppText = "Ask on WhatsApp";
  }
  const whatsAppHref = buildWhatsAppUrl(store.whatsAppNumber, whatsAppMessage);

  let addedText = "";
  if (lastAdded !== null && lastAdded.lineId === line.id) {
    addedText = lastAdded.text;
  }

  return (
    <div className={className}>
      {!canBuy && <p className={unavailableStyles}>{unavailableReason}</p>}

      <div className={buyRow}>
        {quantityControl}
        <Button onClick={addToCart} disabled={!canBuy} className={addButtonWidth}>
          Add to {place}
        </Button>
      </div>
      {whatsAppHref !== undefined && (
        <StoreWhatsAppButton href={whatsAppHref} className={whatsAppWidth}>
          {whatsAppText}
        </StoreWhatsAppButton>
      )}

      {/* Always on the page, so screen readers read the message when it
          appears. Empty until something is added. */}
      <div role="status">
        {addedText !== "" && (
          <div className={addedRow}>
            <CircleCheck aria-hidden="true" className={addedIconStyles} />
            <span>{addedText}</span>
            <Link href={storefrontCartHref(store)} className={viewCartStyles}>
              View {place}
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
