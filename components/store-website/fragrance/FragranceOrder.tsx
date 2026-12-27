"use client";

import { ReceiptDetails } from "@/components/checkout/ReceiptDetails";
import {
  NoSentOrder,
  SentOrderMessage,
  type SentOrderMessageStyles,
} from "@/components/checkout/SentOrderMessage";
import { useSentOrder } from "@/components/checkout/useSentOrder";
import {
  fragranceButtonStyles,
  fragranceOutlineStyles,
  fragrancePageHeadingStyles,
} from "@/components/store-website/fragrance/fragranceStyles";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { cartSubtotal, itemTotal } from "@/lib/cart";
import { itemOptionText } from "@/lib/checkout";
import { formatCedis } from "@/lib/format-price";
import { orderTime, type OrderStep, type ReceiptDetail } from "@/lib/order-receipt";
import type { OrderRequest } from "@/lib/order-request-store";
import type { CartShop } from "@/lib/types";

// The page after a Fragrance store's checkout, at /scentatelier/order (17.39,
// 18.4): what happens next on the left, and the order as a till receipt on the
// right.
//
// Client Component: it reads the order that was just sent (useSentOrder).

// ── Styles ───────────────────────────────────────────────────

const messageStyles: SentOrderMessageStyles = {
  heading: `${fragrancePageHeadingStyles} max-w-[15ch] text-balance`,
  text: "mt-4 max-w-[34rem] text-lg leading-8 text-foreground/85",
  buttons: "mt-7 grid gap-3 sm:flex sm:flex-wrap",
  mainButton: fragranceButtonStyles,
  secondButton: fragranceOutlineStyles,
  note: "mt-4 max-w-[34rem] text-[15px] leading-6 text-foreground/80",
  link: "font-semibold text-store-accent underline underline-offset-4 hover:text-foreground",
};

const layoutStyles =
  "grid gap-10 py-10 lg:grid-cols-[minmax(0,1fr)_28rem] lg:items-start lg:gap-20 lg:py-18";

// Each step beside a large serif number, with a thin line above it.
const stepStyles = "grid grid-cols-[2.75rem_minmax(0,1fr)] border-t border-store-primary/20 py-5";
const stepNumberStyles = "font-heading text-[1.75rem] leading-7 tabular-nums";

const receiptStyles =
  "rounded-control border-t-4 border-store-primary bg-surface px-5 pt-6 pb-7 sm:px-7";
const receiptPartStyles = "mt-5 border-t border-dashed border-store-primary/30 pt-5";
const rowStyles = "flex items-baseline justify-between gap-4";

export function FragranceOrder({ shop }: { shop: CartShop }) {
  const sent = useSentOrder(shop.slug);
  const shopHref = `${shop.href}/shop`;

  if (sent === undefined) {
    return (
      <StoreContainer className="py-16 lg:py-24">
        <NoSentOrder
          shopName={shop.name}
          shopHref={shopHref}
          styles={{ ...messageStyles, heading: fragrancePageHeadingStyles }}
        />
      </StoreContainer>
    );
  }

  return (
    <StoreContainer className={layoutStyles}>
      <div>
        <SentOrderMessage sent={sent} shopHref={shopHref} cartName="bag" styles={messageStyles} />
        <Steps steps={sent.steps} />
      </div>
      <Receipt request={sent.request} details={sent.details} />
    </StoreContainer>
  );
}

function Steps({ steps }: { steps: OrderStep[] }) {
  return (
    <ol role="list" className="mt-10 max-w-[34rem] border-b border-store-primary/20 lg:mt-12">
      {steps.map(({ title, text, state }, index) => (
        <li key={title} aria-current={state === "now" ? "step" : undefined} className={stepStyles}>
          <span
            className={`${stepNumberStyles} ${state === "now" ? "text-store-accent" : "text-foreground/60"}`}
          >
            {index + 1}
          </span>
          <div>
            <p className={`text-[17px] leading-7 ${state === "now" ? "font-semibold" : ""}`}>{title}</p>
            <p className="text-[15px] leading-6 text-muted-foreground">{text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

function Receipt({ request, details }: { request: OrderRequest; details: ReceiptDetail[] }) {
  const { reference, writtenAt, productOptions } = request;
  const items = request.orders.flatMap((order) => order.items);

  return (
    <section aria-labelledby="receipt-heading" className={receiptStyles}>
      <div className={rowStyles}>
        <h2 id="receipt-heading" className="font-heading text-2xl leading-tight font-medium">
          Your order
        </h2>
        <p className="font-semibold tabular-nums">
          <span className="sr-only">Order number: </span>
          {reference}
        </p>
      </div>
      <p className="mt-1 text-[15px] text-muted-foreground">{orderTime(writtenAt)}</p>

      <ul role="list" className={`${receiptPartStyles} space-y-3`}>
        {request.orders.flatMap(({ shop, items: shopItems }) =>
          shopItems.map((item) => (
            <li key={item.id} className={rowStyles}>
              <span className="min-w-0">
                {item.quantity} x {item.productName}
                <span className="block text-sm text-muted-foreground">
                  {itemOptionText(productOptions, shop.slug, item)}
                </span>
              </span>
              <span className="shrink-0 tabular-nums">{formatCedis(itemTotal(item))}</span>
            </li>
          )),
        )}
      </ul>
      <p className={`${receiptPartStyles} ${rowStyles} text-lg font-semibold`}>
        <span>Items total</span>
        <span className="tabular-nums">{formatCedis(cartSubtotal(items))}</span>
      </p>

      <ReceiptDetails
        details={details}
        className={`${receiptPartStyles} space-y-4`}
        nameClassName="text-sm text-muted-foreground"
      />
    </section>
  );
}
