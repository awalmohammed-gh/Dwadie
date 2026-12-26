"use client";

import { useEffect, useRef, type MouseEvent, type PointerEvent } from "react";
import Image from "next/image";
import { ImageOff, MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { whatsAppNumberForShop } from "@/lib/marketplace";
import type { MarketplaceBagEntry } from "./useMarketplaceBag";

// The bag items from one shop: each shop gets its own WhatsApp order.
type ShopOrder = {
  vendorSlug: string;
  vendorName: string;
  entries: MarketplaceBagEntry[];
  subtotal: number;
};

type MarketplaceBagDrawerProps = {
  open: boolean;
  items: MarketplaceBagEntry[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearBag: () => void;
};

// ── Styles ───────────────────────────────────────────────────

// A full-height panel pinned to the right edge, up to 448px wide, over a
// dark overlay. m-0 ml-auto: <dialog> centres itself by default.
const drawerStyles =
  "m-0 ml-auto h-dvh max-h-none w-full max-w-md border-0 bg-surface p-0 " +
  "text-foreground shadow-2xl backdrop:bg-foreground/35 backdrop:backdrop-blur-[1px]";

// The scrolling list of shops, one shop under another with a line between.
const shopListStyles = "flex-1 divide-y divide-border overflow-y-auto px-5";

// One shop's block: its name, its items, its subtotal and its order button.
const shopSectionStyles = "py-4";

// The shop's name above its items.
const shopNameStyles = "font-heading text-sm font-bold text-foreground";

// The shop's subtotal row under its items.
const shopSubtotalRow =
  "mt-1 flex items-center justify-between text-xs text-muted-foreground";
const shopSubtotalAmount = "font-heading text-sm font-extrabold text-foreground";

// The shop's green "Order from ... on WhatsApp" button: at least 44px tall,
// and the text may wrap onto two lines for a long shop name.
const orderButtonStyles =
  "mt-3 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl " +
  "bg-primary px-5 py-2.5 text-center text-sm font-semibold text-surface " +
  "transition-colors hover:bg-primary-hover";

// Shown in place of the button when the shop has no WhatsApp number.
const noNumberNoteStyles =
  "mt-3 rounded-xl bg-muted px-4 py-3 text-center text-xs text-muted-foreground";

// Under the total, when the bag holds more than one shop.
const manyShopsNoteStyles = "mt-2 text-xs text-muted-foreground";

// Puts the bag's items into one group per shop, in the order the shops
// were first added, and adds up each shop's subtotal.
function groupBagByShop(items: MarketplaceBagEntry[]): ShopOrder[] {
  const shopOrders: ShopOrder[] = [];
  for (const entry of items) {
    let shopOrder = shopOrders.find(
      (order) => order.vendorSlug === entry.product.vendorSlug,
    );
    if (shopOrder === undefined) {
      shopOrder = {
        vendorSlug: entry.product.vendorSlug,
        vendorName: entry.product.vendorName,
        entries: [],
        subtotal: 0,
      };
      shopOrders.push(shopOrder);
    }
    shopOrder.entries.push(entry);
    shopOrder.subtotal += entry.product.numericPrice * entry.quantity;
  }
  return shopOrders;
}

// The WhatsApp link for one shop's order: opens a chat with the shop's
// number, with only that shop's items already written out.
function whatsAppOrderLink(shopOrder: ShopOrder, whatsAppNumber: string): string {
  const message = [
    `Hello ${shopOrder.vendorName}! I'd like to order from your shop on Dwadie:`,
    ...shopOrder.entries.map(
      (entry) =>
        `• ${entry.quantity}x ${entry.product.name}: GH₵${entry.product.numericPrice * entry.quantity}`,
    ),
    `Total: GH₵${shopOrder.subtotal}`,
  ].join("\n");

  // wa.me wants the number as digits only: "+233 24 123 4567" becomes
  // "233241234567".
  const digitsOnly = whatsAppNumber.replace(/\D/g, "");

  return `https://wa.me/${digitsOnly}?text=${encodeURIComponent(message)}`;
}

export function MarketplaceBagDrawer({
  open,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearBag,
}: MarketplaceBagDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Whether the current click started on the dark overlay (same rule as Modal, MOT5).
  const pressStartedOnOverlay = useRef(false);

  // Keep the native <dialog> in step with `open` (same as Modal, MOT2).
  // showModal() traps focus inside the drawer, makes the page behind it
  // inert, closes on Esc and gives focus back to the bag button on close.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog === null) {
      return;
    }
    if (open && !dialog.open) {
      dialog.showModal();
    }
    if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // The panel inside fills the whole <dialog>, so a press on the <dialog>
  // element itself is a press on the overlay.
  function handlePointerDown(event: PointerEvent<HTMLDialogElement>) {
    pressStartedOnOverlay.current = event.target === event.currentTarget;
  }

  // Close only when both the press and the release were on the overlay.
  function handleClick(event: MouseEvent<HTMLDialogElement>) {
    const releasedOnOverlay = event.target === event.currentTarget;
    if (pressStartedOnOverlay.current && releasedOnOverlay) {
      onClose();
    }
    pressStartedOnOverlay.current = false;
  }

  const totalAmount = items.reduce(
    (sum, entry) => sum + entry.product.numericPrice * entry.quantity,
    0,
  );

  const shopOrders = groupBagByShop(items);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="bag-drawer-title"
      // Esc, or close() from the effect, tells the page so its state follows.
      onClose={onClose}
      onPointerDown={handlePointerDown}
      onClick={handleClick}
      className={drawerStyles}
    >
      {/* Drawer panel: fills the whole <dialog> (see handlePointerDown) */}
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag aria-hidden="true" className="size-5 text-primary" />
            <h2
              id="bag-drawer-title"
              className="font-heading text-base font-bold text-foreground"
            >
              Your Shopping Bag
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="inline-flex size-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <X className="size-4.5" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <div className="flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
              <ShoppingBag className="size-6" />
            </div>
            <p className="mt-3 font-heading text-sm font-bold text-foreground">
              Your bag is empty
            </p>
            <p className="mt-1 max-w-xs text-xs text-muted-foreground">
              Tap the green shopping bag button on any product to add items and
              order directly via WhatsApp.
            </p>
          </div>
        ) : (
          <>
            <ul className={shopListStyles}>
              {shopOrders.map((shopOrder) => (
                <li key={shopOrder.vendorSlug} className={shopSectionStyles}>
                  <h3 className={shopNameStyles}>{shopOrder.vendorName}</h3>

                  <ul className="divide-y divide-border">
                    {shopOrder.entries.map(({ product, quantity }) => (
                      <li key={product.id} className="flex items-center gap-3.5 py-3">
                        <div className="relative grid size-15 shrink-0 place-items-center overflow-hidden rounded-lg bg-muted">
                          {product.imageSrc ? <Image
                            src={product.imageSrc}
                            alt={product.name}
                            fill
                            sizes="60px"
                            className="object-cover"
                          /> : <ImageOff aria-hidden="true" className="size-5 text-muted-foreground" />}
                        </div>

                        <div className="min-w-0 flex-1">
                          <p className="truncate font-heading text-sm font-bold text-foreground">
                            {product.name}
                          </p>
                          <p className="mt-1 font-heading text-xs font-extrabold text-primary">
                            GH₵{product.numericPrice * quantity}
                          </p>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            aria-label={`Decrease quantity of ${product.name}`}
                            onClick={() => onUpdateQuantity(product.id, -1)}
                            className="inline-flex size-7 items-center justify-center rounded-md border border-border text-foreground hover:bg-muted"
                          >
                            <Minus className="size-3" />
                          </button>
                          <span className="w-5 text-center text-xs font-semibold text-foreground">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            aria-label={`Increase quantity of ${product.name}`}
                            onClick={() => onUpdateQuantity(product.id, 1)}
                            className="inline-flex size-7 items-center justify-center rounded-md border border-border text-foreground hover:bg-muted"
                          >
                            <Plus className="size-3" />
                          </button>
                          <button
                            type="button"
                            aria-label={`Remove ${product.name}`}
                            onClick={() => onRemoveItem(product.id)}
                            className="ml-1 inline-flex size-7 items-center justify-center rounded-md text-muted-foreground hover:bg-error-soft hover:text-error"
                          >
                            <Trash2 className="size-3.5" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <div className={shopSubtotalRow}>
                    <span>Subtotal</span>
                    <span className={shopSubtotalAmount}>
                      GH₵{shopOrder.subtotal}
                    </span>
                  </div>

                  <ShopOrderAction shopOrder={shopOrder} />
                </li>
              ))}
            </ul>

            <div className="border-t border-border bg-[#f9faf9] p-5">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-muted-foreground">
                  Estimated Total
                </span>
                <span className="font-heading text-lg font-extrabold text-foreground">
                  GH₵{totalAmount}
                </span>
              </div>

              {shopOrders.length > 1 && (
                <p className={manyShopsNoteStyles}>
                  Your bag has items from {shopOrders.length} shops. Each shop
                  gets its own WhatsApp order.
                </p>
              )}

              <button
                type="button"
                onClick={onClearBag}
                className="mt-4 w-full text-center text-xs font-medium text-muted-foreground hover:text-foreground"
              >
                Clear bag
              </button>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}

type ShopOrderActionProps = {
  shopOrder: ShopOrder;
};

// One shop's "Order from ... on WhatsApp" button. When the shop has no
// WhatsApp number there's nowhere to send the order, so a short note
// shows in its place.
function ShopOrderAction({ shopOrder }: ShopOrderActionProps) {
  const whatsAppNumber = whatsAppNumberForShop(shopOrder.vendorSlug);

  if (whatsAppNumber === "") {
    return (
      <p className={noNumberNoteStyles}>
        {shopOrder.vendorName} hasn&apos;t added a WhatsApp number yet, so this
        order can&apos;t be sent.
      </p>
    );
  }

  return (
    <a
      href={whatsAppOrderLink(shopOrder, whatsAppNumber)}
      target="_blank"
      rel="noopener noreferrer"
      className={orderButtonStyles}
    >
      <MessageCircle aria-hidden="true" className="size-4 shrink-0" />
      Order from {shopOrder.vendorName} on WhatsApp
    </a>
  );
}
