"use client";

// The marketplace's cart window (17.27): opened from "Cart" in the header, in
// the middle of the screen over whatever page the shopper is on. It has every
// item, with its quantity, and two ways on: the full cart page and checkout.
//
//   one shop        "View full cart" and "Check out" at the bottom
//   several shops   a checkout button under each shop, because each shop gets
//                   its own order, and "View full cart" at the bottom
//
// It shows the same saved carts as /cart and the stores' own cart pages
// (useAllCarts), so nothing is lost on a reload.

import { useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import type { AllCarts } from "@/components/cart/useCart";
import {
  CartCheckoutLink,
  CartItemRow,
  CartShopHeading,
  EmptyMarketplaceCart,
  cartOutlineButton,
  cartSolidButton,
  itemCountText,
} from "@/components/marketplace/MarketplaceCartParts";
import { Modal } from "@/components/ui/Modal";
import { formatCedis } from "@/lib/format-price";
import { cartPageHref } from "@/lib/marketplace";

type MarketplaceCartWindowProps = {
  open: boolean;
  bag: AllCarts;
  onClose: () => void;
};

// ── Styles ───────────────────────────────────────────────────

// Each shop in its own outlined box. Phones have no room for boxes: there a
// thick line separates the shops.
const shopStyles =
  "max-sm:not-first:border-t-4 max-sm:not-first:border-muted max-sm:not-first:pt-5 " +
  "sm:rounded-2xl sm:border sm:border-border sm:px-5 sm:pt-4";
const shopFooterStyles =
  "flex flex-col gap-3 border-t border-border py-4 sm:flex-row sm:items-center sm:justify-between";

// The bottom of the window: the total, then the buttons side by side. Moved up
// against the list (-mt-6), so the items scroll away under its line.
const footerStyles = "-mt-6 border-t border-border bg-surface pt-4 sm:flex-1";
const footerButtons = "mt-3.5 grid grid-cols-2 gap-3";

export function MarketplaceCartWindow({ open, bag, onClose }: MarketplaceCartWindowProps) {
  const itemsRef = useRef<HTMLDivElement>(null);
  // What screen readers are told after a removal.
  const [announcement, setAnnouncement] = useState("");

  const { shopCarts } = bag;
  const isEmpty = shopCarts.length === 0;
  const onlyShop = shopCarts.length === 1 ? shopCarts[0]?.shop : undefined;

  let description: string | undefined = undefined;
  if (onlyShop !== undefined) {
    description = `${itemCountText(bag.itemCount)} from ${onlyShop.name}`;
  } else if (!isEmpty) {
    description = `${itemCountText(bag.itemCount)} from ${shopCarts.length} shops. Each shop gets its own order.`;
  }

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
        <p className="mt-0.5 text-[13px] text-muted-foreground">Delivery is agreed with the seller.</p>

        {onlyShop !== undefined && (
          <div className={footerButtons}>
            <Link href={cartPageHref} onClick={onClose} className={cartOutlineButton}>View full cart</Link>
            <CartCheckoutLink shop={onlyShop} short onLeave={onClose} />
          </div>
        )}
        {onlyShop === undefined && (
          <div className={footerButtons}>
            {/* Phones have the ✕ for this, and need the room for the items. */}
            <button type="button" onClick={onClose} className={`max-sm:hidden ${cartOutlineButton}`}>
              Continue shopping
            </button>
            <Link href={cartPageHref} onClick={onClose} className={`max-sm:col-span-2 ${cartSolidButton}`}>
              View full cart
            </Link>
          </div>
        )}
      </div>
    );
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Your cart"
      description={description}
      footer={footer}
      maxWidth="600"
      appearance="marketplace"
    >
      <div ref={itemsRef} tabIndex={-1} aria-label="Cart items" role="group" className="space-y-4 pb-5 focus:outline-none max-sm:space-y-1">
        {isEmpty && <EmptyMarketplaceCart onLeave={onClose} />}

        {shopCarts.map((shopCart) => (
          <section key={shopCart.shop.slug} aria-label={shopCart.shop.name} className={shopStyles}>
            <CartShopHeading shopCart={shopCart} onLeave={onClose} />
            <ul role="list" className="mt-1 divide-y divide-border">
              {shopCart.items.map((item) => (
                <CartItemRow
                  key={item.id}
                  shop={shopCart.shop}
                  item={item}
                  onRemoved={handleRemoved}
                  onLeave={onClose}
                />
              ))}
            </ul>

            {onlyShop === undefined && (
              <div className={shopFooterStyles}>
                <p className="flex items-baseline justify-between gap-2.5 text-sm text-muted-foreground">
                  Subtotal
                  <strong className="font-heading text-base text-foreground">{formatCedis(shopCart.subtotal)}</strong>
                </p>
                <CartCheckoutLink shop={shopCart.shop} onLeave={onClose} />
              </div>
            )}
          </section>
        ))}
      </div>

      {/* Always here, so screen readers read each new message. */}
      <p role="status" className="sr-only">{announcement}</p>
    </Modal>
  );
}
