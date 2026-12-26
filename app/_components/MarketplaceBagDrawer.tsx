"use client";

import { useEffect, useRef, type MouseEvent, type PointerEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ImageOff, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import type { AllCarts, ShopCart } from "@/components/cart/useCart";
import { itemName, itemTotal, largestQuantity } from "@/lib/cart";
import { formatCedis } from "@/lib/format-price";
import { formatWhatsAppNumber } from "@/lib/whatsapp";

// The marketplace's bag: what the shopper has from every store, one block per
// store, each with its own checkout (17.26). It shows the same saved carts as
// the stores' own cart pages (useAllCarts), so nothing is lost on a reload.

type MarketplaceBagDrawerProps = {
  open: boolean;
  bag: AllCarts;
  onClose: () => void;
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

// The shop's green "Check out with ..." button: at least 44px tall,
// and the text may wrap onto two lines for a long shop name.
const orderButtonStyles =
  "mt-3 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl " +
  "bg-primary px-5 py-2.5 text-center text-sm font-semibold text-surface " +
  "transition-colors hover:bg-primary-hover";

// The small minus and plus buttons: 28px squares.
const quantityButtonStyles =
  "inline-flex size-7 items-center justify-center rounded-md border border-border " +
  "text-foreground enabled:hover:bg-muted disabled:opacity-40";

// Shown in place of the button when the shop has no WhatsApp number.
const noNumberNoteStyles =
  "mt-3 rounded-xl bg-muted px-4 py-3 text-center text-xs text-muted-foreground";

// Under the total, when the bag holds more than one shop.
const manyShopsNoteStyles = "mt-2 text-xs text-muted-foreground";

export function MarketplaceBagDrawer({
  open,
  bag,
  onClose,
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

  // The minus button on the last one takes the item out.
  function handleDecrease(storeSlug: string, itemId: string, quantity: number) {
    if (quantity <= 1) {
      bag.removeItem(storeSlug, itemId);
      return;
    }
    bag.setQuantity(storeSlug, itemId, quantity - 1);
  }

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

        {bag.shopCarts.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <div className="flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
              <ShoppingBag className="size-6" />
            </div>
            <p className="mt-3 font-heading text-sm font-bold text-foreground">
              Your bag is empty
            </p>
            <p className="mt-1 max-w-xs text-xs text-muted-foreground">
              Tap the green shopping bag button on any product to add items and
              send your order on WhatsApp.
            </p>
          </div>
        ) : (
          <>
            <ul className={shopListStyles}>
              {bag.shopCarts.map((shopCart) => (
                <li key={shopCart.shop.slug} className={shopSectionStyles}>
                  <h3 className={shopNameStyles}>{shopCart.shop.name}</h3>

                  <ul className="divide-y divide-border">
                    {shopCart.items.map((item) => (
                      <li key={item.id} className="flex items-center gap-3.5 py-3">
                        <div className="relative grid size-15 shrink-0 place-items-center overflow-hidden rounded-lg bg-muted">
                          {item.imageSrc !== undefined && (
                            <Image
                              src={item.imageSrc}
                              alt=""
                              fill
                              sizes="60px"
                              className="object-cover"
                            />
                          )}
                          {item.imageSrc === undefined && (
                            <ImageOff aria-hidden="true" className="size-5 text-muted-foreground" />
                          )}
                        </div>

                        <div className="min-w-0 flex-1">
                          <p className="truncate font-heading text-sm font-bold text-foreground">
                            {item.productName}
                          </p>
                          {item.variantName !== "" && (
                            <p className="mt-0.5 truncate text-xs text-muted-foreground">
                              {item.variantName}
                            </p>
                          )}
                          <p className="mt-1 font-heading text-xs font-extrabold text-primary">
                            {formatCedis(itemTotal(item))}
                          </p>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            aria-label={`Decrease quantity of ${itemName(item)}`}
                            onClick={() =>
                              handleDecrease(shopCart.shop.slug, item.id, item.quantity)
                            }
                            className={quantityButtonStyles}
                          >
                            <Minus className="size-3" />
                          </button>
                          <span className="w-5 text-center text-xs font-semibold text-foreground">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label={`Increase quantity of ${itemName(item)}`}
                            disabled={item.quantity >= largestQuantity}
                            onClick={() =>
                              bag.setQuantity(shopCart.shop.slug, item.id, item.quantity + 1)
                            }
                            className={quantityButtonStyles}
                          >
                            <Plus className="size-3" />
                          </button>
                          <button
                            type="button"
                            aria-label={`Remove ${itemName(item)}`}
                            onClick={() => bag.removeItem(shopCart.shop.slug, item.id)}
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
                      {formatCedis(shopCart.subtotal)}
                    </span>
                  </div>

                  <ShopOrderAction shopCart={shopCart} onLeave={onClose} />
                </li>
              ))}
            </ul>

            <div className="border-t border-border bg-[#f9faf9] p-5">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-muted-foreground">
                  Estimated Total
                </span>
                <span className="font-heading text-lg font-extrabold text-foreground">
                  {formatCedis(bag.total)}
                </span>
              </div>

              {bag.shopCarts.length > 1 && (
                <p className={manyShopsNoteStyles}>
                  Your bag has items from {bag.shopCarts.length} shops. Each shop
                  gets its own WhatsApp order.
                </p>
              )}

              <button
                type="button"
                onClick={bag.clearAll}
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
  shopCart: ShopCart;
  /** Closes the bag on the way to the checkout, so it isn't left open over
      the page behind it. */
  onLeave: () => void;
};

// One shop's "Check out with ..." button: to its checkout, where the shopper
// adds their details and sends the order on WhatsApp. When the shop has no usable WhatsApp number
// there's nowhere to send the order, so a short note shows in its place.
function ShopOrderAction({ shopCart, onLeave }: ShopOrderActionProps) {
  const { shop } = shopCart;

  if (formatWhatsAppNumber(shop.whatsAppNumber) === undefined) {
    return (
      <p className={noNumberNoteStyles}>
        {shop.name} hasn&apos;t added a WhatsApp number yet, so this order can&apos;t
        be sent.
      </p>
    );
  }

  return (
    <Link href={shop.checkoutHref} onClick={onLeave} className={orderButtonStyles}>
      Check out with {shop.name}
      <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
    </Link>
  );
}
