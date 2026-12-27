"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import Link from "next/link";
import { WhatsAppIcon } from "@/app/_components/WhatsAppIcon";
import { useCart } from "@/components/cart/useCart";
import {
  fragranceButtonStyles,
  fragranceOutlineStyles,
  fragrancePageHeadingStyles,
} from "@/components/store-website/fragrance/fragranceStyles";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { cartSubtotal, itemTotal } from "@/lib/cart";
import { checkoutOrderUrl, type CheckoutValues } from "@/lib/checkout";
import { formatCedis } from "@/lib/format-price";
import {
  readOrderRequest,
  readServerOrderRequest,
  subscribeToOrderRequest,
  type OrderRequest,
} from "@/lib/order-request-store";
import { storeShopHref } from "@/lib/store-website";
import type { StorefrontStore } from "@/lib/types";

// What a shopper sees after sending an order from a Fragrance store's checkout,
// at /scentatelier/order: what happens next on the left, and the order as a
// receipt on the right.
//
// The order isn't placed until the store replies on WhatsApp, and the page says
// so. Nothing is saved, so after a refresh there is no order to show
// (lib/order-request-store.ts).
//
// Client Component: it reads the order that was just sent.

// ── Styles ───────────────────────────────────────────────────

const layoutStyles =
  "grid gap-10 py-10 lg:grid-cols-[minmax(0,1fr)_28rem] lg:items-start lg:gap-20 lg:py-18";
const textStyles = "mt-4 max-w-[34rem] text-lg leading-8 text-foreground/85";
const buttonsStyles = "mt-7 flex flex-wrap gap-3";
const clearBagStyles = "mt-8 max-w-[34rem] border-t border-store-primary/20 pt-6 text-base leading-7";
const clearButtonStyles =
  "font-semibold text-store-accent underline underline-offset-4 hover:text-foreground";

const receiptStyles =
  "rounded-control border-t-4 border-store-primary bg-surface px-5 pt-6 pb-7 sm:px-7";
const receiptPartStyles = "mt-5 border-t border-dashed border-store-primary/30 pt-5";
const rowStyles = "flex items-baseline justify-between gap-4";
const smallHeadingStyles = "text-sm text-muted-foreground";

const sentAtFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  hour: "numeric",
  minute: "2-digit",
});

export function FragranceOrder({ store }: { store: StorefrontStore }) {
  const request = useSyncExternalStore(
    subscribeToOrderRequest,
    readOrderRequest,
    readServerOrderRequest,
  );

  if (request === undefined || request.order.shop.slug !== store.slug) {
    return (
      <StoreContainer className="py-16 lg:py-24">
        <h1 className={fragrancePageHeadingStyles}>There is no order to show</h1>
        <p className={textStyles}>
          An order shows here right after you send it. If you have sent one, you will find it in
          your WhatsApp chat with {store.name}.
        </p>
        <Link href={storeShopHref(store)} className={`${fragranceButtonStyles} mt-7`}>
          Go to the shop
        </Link>
      </StoreContainer>
    );
  }

  return <SentOrder store={store} request={request} />;
}

function SentOrder({ store, request }: { store: StorefrontStore; request: OrderRequest }) {
  const { order, customer, reference, isFromBag } = request;
  const cart = useCart(store.slug);
  const whatsAppHref = checkoutOrderUrl([order], customer, reference);

  return (
    <StoreContainer>
      <div className={layoutStyles}>
        <div>
          <h1 className={fragrancePageHeadingStyles}>Press send in WhatsApp to order</h1>
          <p className={textStyles}>
            Your order is written out there. Once you have sent it, {store.name} replies to confirm
            the items, the delivery and how to pay.
          </p>

          <div className={buttonsStyles}>
            <a
              href={whatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              className={fragranceButtonStyles}
            >
              <WhatsAppIcon className="size-5" />
              Open WhatsApp again
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <Link href={storeShopHref(store)} className={fragranceOutlineStyles}>
              Continue shopping
            </Link>
          </div>

          {/* Always on the page, so screen readers read the change. */}
          {isFromBag && (
            <p role="status" className={clearBagStyles}>
              {cart.items.length === 0 ? (
                "Your shopping bag is empty."
              ) : (
                <>
                  Your bag still has these items.{" "}
                  <button type="button" onClick={cart.clearCart} className={clearButtonStyles}>
                    Clear your bag
                  </button>{" "}
                  once the order is sent.
                </>
              )}
            </p>
          )}
        </div>

        <Receipt request={request} />
      </div>
    </StoreContainer>
  );
}

function Receipt({ request }: { request: OrderRequest }) {
  const { order, customer, reference, sentAt } = request;

  return (
    <section aria-labelledby="receipt-heading" className={receiptStyles}>
      <div className={rowStyles}>
        <h2 id="receipt-heading" className="font-heading text-2xl leading-tight font-medium">
          Your order
        </h2>
        <p className="font-semibold tabular-nums">
          <span className="sr-only">Reference: </span>
          {reference}
        </p>
      </div>
      <p className="mt-1 text-[15px] text-muted-foreground">
        {sentAtFormat.format(new Date(sentAt))}
      </p>

      <ul role="list" className={`${receiptPartStyles} space-y-3`}>
        {order.items.map((item) => (
          <li key={item.id} className={rowStyles}>
            <span className="min-w-0">
              {item.quantity} x {item.productName}
              {item.variantName !== "" && (
                <span className="block text-sm text-muted-foreground">{item.variantName}</span>
              )}
            </span>
            <span className="shrink-0 tabular-nums">{formatCedis(itemTotal(item))}</span>
          </li>
        ))}
      </ul>
      <p className={`${receiptPartStyles} ${rowStyles} text-lg font-semibold`}>
        <span>Items total</span>
        <span className="tabular-nums">{formatCedis(cartSubtotal(order.items))}</span>
      </p>

      <dl className={`${receiptPartStyles} space-y-4`}>
        <ReceiptLine name="For">{customer.fullName.trim()}</ReceiptLine>
        <ReceiptLine name={customer.deliveryMethod === "delivery" ? "Delivery to" : "Self pickup"}>
          {customer.deliveryMethod === "delivery"
            ? addressOf(customer)
            : `${order.shop.name}, ${order.shop.location}`}
        </ReceiptLine>
        {customer.notes.trim() !== "" && (
          <ReceiptLine name="Notes">{customer.notes.trim()}</ReceiptLine>
        )}
      </dl>
    </section>
  );
}

function ReceiptLine({ name, children }: { name: string; children: ReactNode }) {
  return (
    <div>
      <dt className={smallHeadingStyles}>{name}</dt>
      <dd className="wrap-break-word">{children}</dd>
    </div>
  );
}

function addressOf({ streetAddress, city, region }: CheckoutValues): string {
  return [streetAddress, city, region].map((part) => part.trim()).join(", ");
}
