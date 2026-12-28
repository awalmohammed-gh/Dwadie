"use client";

import { useState } from "react";
import { ChevronUp, ShoppingBasket } from "lucide-react";
import { useCart } from "@/components/cart/useCart";
import { FreshBasket } from "@/components/store-website/fresh/FreshBasket";
import { Modal } from "@/components/ui/Modal";
import { formatCedis } from "@/lib/format-price";
import type { StorefrontStore } from "@/lib/types";

// The basket of a Fresh shop, always in view while shopping (17.62):
//
//   FreshBasketPanel  from 1024px, beside the products
//   FreshBasketBar    smaller, a bar at the bottom of the screen with the number
//                     of items and the total. It opens the basket.
//
// Client Component: it reads the cart, and opens the window.

type FreshShopBasketProps = {
  store: StorefrontStore;
};

// ── Styles ───────────────────────────────────────────────────

// The line at the top is the shelves' edge. The panel stops under the header, and
// is never taller than the screen.
const panelStyles =
  "sticky top-24 flex max-h-[calc(100dvh-7rem)] flex-col border border-border " +
  "border-t-[3px] border-t-store-primary p-4 max-lg:hidden xl:p-5";

// It stays at the bottom of the screen, and stops above the footer at the end.
const barStyles =
  "sticky bottom-0 z-30 border-t border-border bg-surface px-4 pt-2.5 " +
  "pb-[calc(0.625rem+env(safe-area-inset-bottom))] sm:px-5 lg:hidden";
const barButtonStyles =
  "flex min-h-13 w-full items-center gap-2.5 rounded-xl bg-store-primary px-4 text-base font-bold " +
  "text-surface transition-colors duration-150 hover:bg-store-primary-hover";

function itemsText(count: number): string {
  return count === 1 ? "1 item" : `${count} items`;
}

export function FreshBasketPanel({ store }: FreshShopBasketProps) {
  const { itemCount } = useCart(store.slug);

  return (
    <section aria-labelledby="fresh-basket-heading" className={panelStyles}>
      <div className="mb-1 flex items-baseline justify-between gap-3">
        <h2 id="fresh-basket-heading" className="font-heading text-lg font-extrabold">
          Your basket
        </h2>
        {itemCount > 0 && <p className="text-sm text-foreground/75">{itemsText(itemCount)}</p>}
      </div>
      <FreshBasket store={store} />
    </section>
  );
}

export function FreshBasketBar({ store }: FreshShopBasketProps) {
  const { itemCount, subtotal } = useCart(store.slug);
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {itemCount > 0 && (
        <div className={barStyles}>
          <button
            type="button"
            aria-haspopup="dialog"
            aria-expanded={isOpen}
            aria-label={`Your basket, ${itemsText(itemCount)}, ${formatCedis(subtotal)}`}
            onClick={() => setIsOpen(true)}
            className={barButtonStyles}
          >
            <ShoppingBasket aria-hidden="true" className="size-5.5" />
            {itemsText(itemCount)}
            <ChevronUp aria-hidden="true" className="size-4.5" />
            <span className="ml-auto tabular-nums">{formatCedis(subtotal)}</span>
          </button>
        </div>
      )}
      <Modal open={isOpen} onClose={() => setIsOpen(false)} title="Your basket" placement="side">
        <FreshBasket store={store} />
      </Modal>
    </>
  );
}
