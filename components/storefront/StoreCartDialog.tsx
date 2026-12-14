"use client";

import type { ReactNode } from "react";
import { Trash2 } from "lucide-react";
import { ProductImage } from "@/components/marketplace/ProductImage";
import { QuantityControl } from "@/components/storefront/QuantityControl";
import { useStoreCart } from "@/components/storefront/StoreCartProvider";
import { Button } from "@/components/ui/Button";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { IconButton } from "@/components/ui/IconButton";
import { Modal } from "@/components/ui/Modal";
import { formatCedis } from "@/lib/format-price";
import {
  largestQuantity,
  lineName,
  lineTotal,
  orderMessage,
  whatsAppLink,
} from "@/lib/storefront";
import type { StorefrontStore } from "@/lib/types";

// The shopper's cart on a store page, opened from the navbar's cart button
// (10.3, SV11). Built on the approved Modal: focus stays inside, Esc and
// the overlay close it, and focus returns to the cart button.
//
// Each line has its photo, name and option, its total, a quantity control
// and a remove button. The footer sends the whole cart as one WhatsApp
// order to this store (one store, one message).
//
// Client Component: it reads and changes the cart.

type StoreCartDialogProps = {
  store: StorefrontStore;
};

// ── Styles ───────────────────────────────────────────────────

// The lines, one under another, with a thin line between them.
const listStyles = "divide-y divide-border";

// One line: photo, then the text and controls beside it.
const lineStyles = "flex gap-3 py-3 first:pt-0";

// The photo: a 56px square with 8px corners.
const photoStyles = "w-14 shrink-0 rounded-lg";

// The text column fills the rest of the row.
const lineBodyStyles = "min-w-0 flex-1";

// The name with its option: 14px semibold, at most two lines.
const lineNameStyles = "line-clamp-2 text-sm font-semibold text-foreground";

// The line total under the name: 13px dark green, equal-width digits.
const lineTotalStyles = "mt-0.5 text-[13px] font-semibold tabular-nums text-primary";

// The quantity and the remove button in one row under the text.
const controlsRow = "mt-2 flex items-center justify-between gap-2";

// The total under the lines: a light line above it, the amount in bold.
const totalRow =
  "mt-3 flex items-center justify-between border-t border-border pt-3 text-sm";
const totalLabelStyles = "font-medium text-muted-foreground";
const totalAmountStyles =
  "font-heading text-lg font-extrabold tabular-nums text-foreground";

// The empty cart's sentence.
const emptyStyles = "text-sm text-muted-foreground";

export function StoreCartDialog({ store }: StoreCartDialogProps) {
  const cart = useStoreCart();

  let total = 0;
  for (const line of cart.lines) {
    total += lineTotal(line);
  }

  const isEmpty = cart.lines.length === 0;

  // The buttons, main action last (MO4). Only when there is something to send.
  let footer: ReactNode = undefined;
  if (!isEmpty) {
    footer = (
      <>
        <Button variant="ghost" onClick={cart.clearCart}>
          Clear cart
        </Button>
        <ButtonLink
          href={whatsAppLink(store.whatsAppNumber, orderMessage(store, cart.lines))}
          target="_blank"
          rel="noopener noreferrer"
        >
          Send order on WhatsApp
        </ButtonLink>
      </>
    );
  }

  let description = `Your order goes to ${store.name} on WhatsApp.`;
  if (isEmpty) {
    description = "Nothing here yet.";
  }

  return (
    <Modal
      open={cart.isOpen}
      onClose={cart.closeCart}
      title="Your cart"
      description={description}
      footer={footer}
    >
      {isEmpty && (
        <p className={emptyStyles}>
          Add products from {store.name}, then send your order on WhatsApp.
        </p>
      )}

      {!isEmpty && (
        <>
          <ul role="list" className={listStyles}>
            {cart.lines.map((line) => (
              <li key={line.id} className={lineStyles}>
                {/* Decorative: the name is read straight after it. */}
                <ProductImage
                  src={line.imageSrc}
                  alt=""
                  sizes="56px"
                  className={photoStyles}
                />

                <div className={lineBodyStyles}>
                  <p className={lineNameStyles}>{lineName(line)}</p>
                  <p className={lineTotalStyles}>{formatCedis(lineTotal(line))}</p>

                  <div className={controlsRow}>
                    <QuantityControl
                      value={line.quantity}
                      onChange={(quantity) => cart.setLineQuantity(line.id, quantity)}
                      max={largestQuantity}
                      label={`Quantity of ${lineName(line)}`}
                    />
                    <IconButton
                      label={`Remove ${lineName(line)}`}
                      icon={<Trash2 />}
                      onClick={() => cart.removeLine(line.id)}
                    />
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className={totalRow}>
            <span className={totalLabelStyles}>Total</span>
            <span className={totalAmountStyles}>{formatCedis(total)}</span>
          </div>
        </>
      )}
    </Modal>
  );
}
