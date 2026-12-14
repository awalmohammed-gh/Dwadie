"use client";

import { useEffect, useRef, type MouseEvent, type PointerEvent } from "react";
import Image from "next/image";
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import type { HomeProduct } from "@/lib/types";

type BagEntry = {
  product: HomeProduct;
  quantity: number;
};

type MarketplaceBagDrawerProps = {
  open: boolean;
  items: BagEntry[];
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

  const whatsappSummary = encodeURIComponent(
    [
      "Hello! I'd like to order from Dwadie:",
      ...items.map(
        (entry) =>
          `• ${entry.quantity}x ${entry.product.name} (${entry.product.vendorName}): GH₵${entry.product.numericPrice * entry.quantity}`,
      ),
      `Total: GH₵${totalAmount}`,
    ].join("\n"),
  );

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
            <ul className="flex-1 divide-y divide-border overflow-y-auto px-5">
              {items.map(({ product, quantity }) => (
                <li key={product.id} className="flex items-center gap-3.5 py-4">
                  <div className="relative size-15 shrink-0 overflow-hidden rounded-lg bg-muted">
                    <Image
                      src={product.imageSrc}
                      alt={product.name}
                      fill
                      sizes="60px"
                      className="object-cover"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate font-heading text-sm font-bold text-foreground">
                      {product.name}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      By {product.vendorName}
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

            <div className="border-t border-border bg-[#f9faf9] p-5">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-muted-foreground">
                  Estimated Total
                </span>
                <span className="font-heading text-lg font-extrabold text-foreground">
                  GH₵{totalAmount}
                </span>
              </div>

              <a
                href={`https://wa.me/?text=${whatsappSummary}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-surface transition-colors hover:bg-primary-hover"
              >
                <MessageCircle className="size-4" />
                Order on WhatsApp
              </a>

              <button
                type="button"
                onClick={onClearBag}
                className="mt-2.5 w-full text-center text-xs font-medium text-muted-foreground hover:text-foreground"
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
