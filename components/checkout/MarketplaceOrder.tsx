"use client";

import { Check } from "lucide-react";
import { CheckoutCard } from "@/components/checkout/CheckoutCard";
import { CheckoutVendorOrders } from "@/components/checkout/CheckoutVendorOrders";
import { ReceiptDetails } from "@/components/checkout/ReceiptDetails";
import {
  NoSentOrder,
  SentOrderMessage,
  type SentOrderMessageStyles,
} from "@/components/checkout/SentOrderMessage";
import { useSentOrder } from "@/components/checkout/useSentOrder";
import { cartSubtotal, countItems, orderLines } from "@/lib/cart";
import { formatCedis } from "@/lib/format-price";
import { marketplacePageHref } from "@/lib/marketplace";
import { orderTime, type OrderStep } from "@/lib/order-receipt";

// The page after the marketplace's checkout, at /order (18.4), in the same white
// cards: what to do now and one box per vendor on the left, and the order's
// number, total and details on the right.
//
// Client Component: it reads the order that was just sent (useSentOrder).

// ── Styles ───────────────────────────────────────────────────

const buttonBase =
  "inline-flex min-h-13 items-center justify-center gap-2.5 rounded-lg px-6 text-base font-bold " +
  "whitespace-nowrap transition-colors";
const messageStyles: SentOrderMessageStyles = {
  heading: "font-heading text-2xl leading-tight font-extrabold tracking-tight text-balance lg:text-[1.75rem]",
  text: "mt-2 max-w-[36rem] text-base leading-7 text-muted-foreground",
  buttons: "mt-6 grid gap-3 sm:flex sm:flex-wrap",
  mainButton: `${buttonBase} bg-forest text-surface hover:bg-primary-hover`,
  secondButton: `${buttonBase} border border-forest text-forest hover:bg-primary-soft`,
  note: "mt-4 text-[15px] leading-6 text-muted-foreground",
  link: "font-bold text-forest underline underline-offset-4",
};

const messageCardStyles = "rounded-lg bg-surface px-4 py-7 shadow-sm sm:px-6 lg:px-8 lg:py-9";
const layoutStyles =
  "flex flex-col gap-4 max-lg:pb-10 lg:grid lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start lg:gap-6 " +
  "xl:grid-cols-[minmax(0,1fr)_22rem]";

// The steps under each other on phones, and side by side from 640px, each
// under a line that is green once the order is there.
const stepsStyles = "mt-8 grid gap-5 border-t border-border pt-7 sm:grid-cols-3 sm:gap-4 sm:border-0 sm:pt-0";
const stepStyles = "flex gap-3 sm:border-t-3 sm:pt-4";
const stepMarkStyles =
  "grid size-7 shrink-0 place-items-center rounded-full text-sm leading-none font-bold tabular-nums";
const stepColours = {
  done: { line: "sm:border-forest", mark: "bg-forest text-surface" },
  now: { line: "sm:border-forest", mark: "bg-primary-soft text-forest ring-1 ring-forest" },
  later: { line: "sm:border-border", mark: "bg-muted text-muted-foreground" },
};

const rowStyles = "flex items-baseline justify-between gap-4";

export function MarketplaceOrder() {
  const sent = useSentOrder();

  if (sent === undefined) {
    return (
      <div className={`${messageCardStyles} mb-10`}>
        <NoSentOrder shopHref={marketplacePageHref} headingTag="h2" styles={messageStyles} />
      </div>
    );
  }

  const { request, steps, details } = sent;
  const { orders, customer } = request;
  const items = orderLines(orders).map(({ item }) => item);
  const isDelivery = customer.deliveryMethod === "delivery";

  return (
    <div className={layoutStyles}>
      <div className="min-w-0 space-y-4">
        <div className={messageCardStyles}>
          <SentOrderMessage
            sent={sent}
            shopHref={marketplacePageHref}
            cartName="cart"
            headingTag="h2"
            styles={messageStyles}
          />
          <Steps steps={steps} />
        </div>

        <CheckoutCard id="ordered-title" title={orders.length === 1 ? "What you ordered" : "Your orders"}>
          <CheckoutVendorOrders
            orders={orders}
            productOptions={request.productOptions}
            deliveryMethod={customer.deliveryMethod}
          />
        </CheckoutCard>
      </div>

      <CheckoutCard id="receipt-title" title="Order summary" className="lg:sticky lg:top-6">
        <p className={`${rowStyles} text-[15px]`}>
          Order number <strong className="font-extrabold tabular-nums">{request.reference}</strong>
        </p>
        <p className="mt-1 text-sm text-muted-foreground">{orderTime(request.writtenAt)}</p>

        <dl className="mt-5 space-y-3 border-t border-border pt-5 text-[15px]">
          <div className={rowStyles}>
            <dt>Delivery fee</dt>
            <dd className="text-right text-muted-foreground">
              {isDelivery ? "Agreed on WhatsApp" : "None for pickup"}
            </dd>
          </div>
          <div className={rowStyles}>
            <dt className="font-bold">Items total ({countItems(items)})</dt>
            <dd className="font-heading text-xl font-extrabold whitespace-nowrap">
              {formatCedis(cartSubtotal(items))}
            </dd>
          </div>
        </dl>

        <ReceiptDetails
          details={details}
          className="mt-5 space-y-4 border-t border-border pt-5 text-[15px] leading-6"
          nameClassName="text-sm text-muted-foreground"
          linesClassName="font-semibold"
        />
      </CheckoutCard>
    </div>
  );
}

function Steps({ steps }: { steps: OrderStep[] }) {
  return (
    <ol role="list" className={stepsStyles}>
      {steps.map(({ title, text, state }, index) => (
        <li
          key={title}
          aria-current={state === "now" ? "step" : undefined}
          className={`${stepStyles} ${stepColours[state].line}`}
        >
          <span className={`${stepMarkStyles} ${stepColours[state].mark}`}>
            {state === "done" ? <Check aria-label="Done" strokeWidth={3} className="size-4" /> : index + 1}
          </span>
          <div>
            <p className="text-[15px] leading-6 font-bold">{title}</p>
            <p className="text-sm leading-5.5 text-muted-foreground">{text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
