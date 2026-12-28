"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { CartQuantityControl } from "@/components/cart/CartQuantityControl";
import { CartRemoveButton } from "@/components/cart/CartRemoveButton";
import { useCart } from "@/components/cart/useCart";
import { ProductImage } from "@/components/marketplace/ProductImage";
import { freshButtonStyles } from "@/components/store-website/fresh/freshStyles";
import { itemTotal } from "@/lib/cart";
import { formatCedis } from "@/lib/format-price";
import { storeCheckoutHref } from "@/lib/store-website";
import type { StorefrontStore } from "@/lib/types";

// What is in the basket of a Fresh store (17.62): every item with its quantity,
// the total and the way to the checkout. It fills the height it is given: many
// items scroll, and the total and the button stay in view.
//
// The shop shows it beside its products on a computer, and in a window that
// slides in on smaller screens (FreshShopBasket).
//
// Client Component: it reads and changes the cart.

type FreshBasketProps = {
  store: StorefrontStore;
};

// ── Styles ───────────────────────────────────────────────────

// relative keeps the hidden words of the rows inside the list.
const listStyles =
  "relative -mr-2 min-h-0 flex-1 divide-y divide-store-primary/12 overflow-y-auto overscroll-contain pr-2";
const photoStyles = "size-12! shrink-0 rounded-lg";

export function FreshBasket({ store }: FreshBasketProps) {
  const cart = useCart(store.slug);
  const [removedItem, setRemovedItem] = useState("");
  const basketRef = useRef<HTMLDivElement>(null);

  // The button goes away with its item, so the keyboard moves to the basket.
  function handleRemoved(name: string) {
    setRemovedItem(name);
    basketRef.current?.focus();
  }

  return (
    <div
      ref={basketRef}
      tabIndex={-1}
      className="flex h-full min-h-0 flex-col focus:outline-none"
    >
      <p role="status" className="sr-only">
        {removedItem !== "" && `Removed ${removedItem} from your basket.`}
      </p>

      {cart.items.length === 0 && (
        <p className="pt-1 text-[15px] leading-6 text-foreground/80">
          Nothing in it yet. What you add shows here.
        </p>
      )}

      {cart.items.length > 0 && (
        <>
          <ul role="list" className={listStyles}>
            {cart.items.map((item) => (
              <li key={item.id} className="py-3">
                <div className="flex items-start gap-3">
                  <ProductImage src={item.imageSrc} alt="" sizes="48px" className={photoStyles} />
                  <p className="min-w-0 flex-1 text-[15px] leading-5 font-semibold wrap-break-word">
                    {item.productName}
                    {item.variantName !== "" && (
                      <span className="block text-sm font-normal text-foreground/75">
                        {item.variantName}
                      </span>
                    )}
                  </p>
                  <CartRemoveButton
                    storeSlug={store.slug}
                    item={item}
                    place="basket"
                    onRemoved={handleRemoved}
                    className="-mt-2 -mr-2"
                  />
                </div>
                <div className="mt-2 flex items-center justify-between gap-2">
                  <CartQuantityControl storeSlug={store.slug} item={item} />
                  <p className="text-[15px] font-bold tabular-nums">{formatCedis(itemTotal(item))}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="border-t border-store-primary/20 pt-4">
            <p className="flex items-baseline justify-between gap-4 font-heading text-lg font-extrabold">
              <span>Total</span>
              <span className="tabular-nums">{formatCedis(cart.subtotal)}</span>
            </p>
            <Link href={storeCheckoutHref(store)} className={`${freshButtonStyles} mt-3 w-full`}>
              Checkout
            </Link>
          </div>
        </>
      )}
    </div>
  );
}
