"use client";

// The marketplace's cart window on phones and tablets (17.43): opened from
// "Cart" in the header, it slides in from the right and fills a phone's screen.
// From 1024px there is no window: "Cart" is a link to the cart page (/cart).
// It has every item in one list, whichever shops they are from (17.28), then
// the total and three ways on: back to the page, the full cart page and the
// checkout.
//
// It shows the same saved carts as /cart and the stores' own cart pages
// (useAllCarts), so nothing is lost on a reload.

import { useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { AllCarts } from "@/components/cart/useCart";
import {
  CartItemList,
  EmptyMarketplaceCart,
  cartOutlineButton,
  cartSolidButton,
  itemCountText,
} from "@/components/marketplace/MarketplaceCartParts";
import { Modal } from "@/components/ui/Modal";
import { formatCedis } from "@/lib/format-price";
import { cartPageHref, checkoutPageHref } from "@/lib/marketplace";

type MarketplaceCartWindowProps = {
  open: boolean;
  bag: AllCarts;
  onClose: () => void;
};

// ── Styles ───────────────────────────────────────────────────

// The bottom of the window: the total, then the buttons. Moved up
// against the list (-mt-6), so the items scroll away under its line.
const footerStyles = "-mt-6 border-t border-border bg-surface pt-4 sm:flex-1";

// "Keep shopping": pale green, as wide as the two buttons under it.
const keepShoppingStyles =
  "col-span-2 inline-flex min-h-11 items-center justify-center rounded-xl bg-primary-soft px-5 " +
  "text-[15px] font-bold text-forest hover:bg-muted";

export function MarketplaceCartWindow({ open, bag, onClose }: MarketplaceCartWindowProps) {
  const itemsRef = useRef<HTMLDivElement>(null);
  // What screen readers are told after a removal.
  const [announcement, setAnnouncement] = useState("");

  const isEmpty = bag.lines.length === 0;

  // The bin is gone with its item, so the keyboard moves to the list instead
  // of being lost.
  function handleRemoved(name: string) {
    setAnnouncement(`Removed ${name} from your cart.`);
    itemsRef.current?.focus();
  }

  let footer: ReactNode = undefined;
  if (!isEmpty) {
    footer = (
      <div className={footerStyles}>
        <p className="flex items-baseline justify-between gap-4 font-heading font-extrabold">
          <span>Total</span>
          <span className="text-2xl tracking-tight whitespace-nowrap text-forest">{formatCedis(bag.total)}</span>
        </p>
        <p className="mt-0.5 text-[13px] text-muted-foreground">Delivery is confirmed after you order.</p>

        <div className="mt-3.5 grid grid-cols-2 gap-3">
          {/* Closes the cart, so the shopper is back where they were. */}
          <button type="button" onClick={onClose} className={keepShoppingStyles}>
            <ArrowLeft aria-hidden="true" className="mr-2 size-4" /> Keep shopping
          </button>
          <Link href={cartPageHref} onClick={onClose} className={cartOutlineButton}>View full cart</Link>
          <Link href={checkoutPageHref} onClick={onClose} className={cartSolidButton}>Checkout</Link>
        </div>
      </div>
    );
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Your cart"
      description={isEmpty ? undefined : itemCountText(bag.itemCount)}
      footer={footer}
      placement="side"
    >
      <div ref={itemsRef} tabIndex={-1} aria-label="Cart items" role="group" className="pb-5 focus:outline-none">
        {isEmpty && <EmptyMarketplaceCart onLeave={onClose} />}
        {!isEmpty && <CartItemList lines={bag.lines} onRemoved={handleRemoved} onLeave={onClose} />}
      </div>

      {/* Always here, so screen readers read each new message. */}
      <p role="status" className="sr-only">{announcement}</p>
    </Modal>
  );
}
