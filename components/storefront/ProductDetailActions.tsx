"use client";

import { useState } from "react";
import { CircleCheck } from "lucide-react";
import { useStoreCart } from "@/components/storefront/StoreCartProvider";
import { StoreWhatsAppButton } from "@/components/storefront/StoreWhatsAppButton";
import { Button } from "@/components/ui/Button";
import {
  backInStockMessage,
  lineName,
  orderMessage,
  whatsAppLink,
} from "@/lib/storefront";
import type { StorefrontCartLine, StorefrontStore } from "@/lib/types";

// The product page's two actions (10.24, SV16):
//
//   Add to cart        puts the chosen option and quantity in the cart, and
//                      says so in a message with a "View cart" button
//   Order on WhatsApp  sends just this item to the store straight away
//
// When the product or the chosen option can't be bought, Add to cart is
// off, a short note says why, and the WhatsApp button asks the store
// whether it will be back instead.
//
// Client Component: it changes the cart.

type ProductDetailActionsProps = {
  store: StorefrontStore;
  /** The item as it would go in the cart: product, option, price, quantity. */
  line: StorefrontCartLine;
  /** Why it can't be bought, e.g. "Out of stock". Leave out when it can. */
  unavailableReason?: string;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// The two buttons: stacked and full width on phones, side by side from
// 640px, 12px apart.
const buttonsRow = "flex flex-col gap-3 sm:flex-row";
const buttonWidth = "w-full sm:w-auto";

// Why it can't be bought: 14px semibold amber-brown, above the buttons.
const unavailableStyles = "mb-3 text-sm font-semibold text-warning-strong";

// The "Added" message under the buttons: a pale green row with a check,
// the sentence and a "View cart" text button.
const addedRow =
  "mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 rounded-control bg-primary-soft " +
  "px-3 py-2 text-sm text-primary";
const addedIconStyles = "size-4 shrink-0";
const viewCartStyles =
  "min-h-11 font-semibold underline underline-offset-4 hover:text-primary-hover";

export function ProductDetailActions({
  store,
  line,
  unavailableReason,
  className,
}: ProductDetailActionsProps) {
  const cart = useStoreCart();

  // The last thing added from this page. The message shows only while the
  // same option is chosen, so it never describes a different size.
  const [lastAdded, setLastAdded] = useState<{
    lineId: string;
    text: string;
  } | null>(null);

  const canBuy = unavailableReason === undefined;

  function addToCart() {
    cart.addLine(line);
    setLastAdded({
      lineId: line.id,
      text: `Added ${line.quantity} x ${lineName(line)} to your cart.`,
    });
  }

  // The WhatsApp button orders this item, or asks about it when it can't
  // be bought.
  let whatsAppHref = whatsAppLink(store.whatsAppNumber, orderMessage(store, [line]));
  let whatsAppText = "Order on WhatsApp";
  if (!canBuy) {
    whatsAppHref = whatsAppLink(
      store.whatsAppNumber,
      backInStockMessage(store, lineName(line)),
    );
    whatsAppText = "Ask on WhatsApp";
  }

  let addedText = "";
  if (lastAdded !== null && lastAdded.lineId === line.id) {
    addedText = lastAdded.text;
  }

  return (
    <div className={className}>
      {!canBuy && <p className={unavailableStyles}>{unavailableReason}</p>}

      <div className={buttonsRow}>
        <Button onClick={addToCart} disabled={!canBuy} className={buttonWidth}>
          Add to cart
        </Button>
        <StoreWhatsAppButton href={whatsAppHref} className={buttonWidth}>
          {whatsAppText}
        </StoreWhatsAppButton>
      </div>

      {/* Always on the page, so screen readers read the message when it
          appears. Empty until something is added. */}
      <div role="status">
        {addedText !== "" && (
          <div className={addedRow}>
            <CircleCheck aria-hidden="true" className={addedIconStyles} />
            <span>{addedText}</span>
            <button type="button" onClick={cart.openCart} className={viewCartStyles}>
              View cart
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
