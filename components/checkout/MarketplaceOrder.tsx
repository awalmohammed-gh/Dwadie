"use client";

import { Check } from "lucide-react";
import { CheckoutSection, summaryPanelStyles } from "@/components/checkout/CheckoutSection";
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

// The page after the marketplace's checkout, at /order (18.4, 17.65), laid out like
// it: what to do now, what happens next and what was ordered on the left, and
// the order's number, total and details on the right.
//
// Client Component: it reads the order that was just sent (useSentOrder).

// ── Styles ───────────────────────────────────────────────────

const buttonBase =
  "inline-flex min-h-12 items-center justify-center gap-2.5 rounded-md px-6 text-[15px] font-semibold " +
  "whitespace-nowrap transition-colors";
const messageStyles: SentOrderMessageStyles = {
  heading: "font-heading text-2xl leading-tight font-bold tracking-[-0.015em] text-balance sm:text-[1.75rem]",
  text: "mt-2 max-w-[36rem] text-base leading-7 text-muted-foreground",
  buttons: "mt-6 grid gap-3 sm:flex sm:flex-wrap",
  mainButton: `${buttonBase} bg-forest text-surface hover:bg-primary-hover`,
  secondButton: `${buttonBase} border border-forest/45 text-forest hover:border-forest hover:bg-primary-soft`,
  note: "mt-4 text-sm leading-6 text-muted-foreground",
  link: "font-semibold text-forest underline underline-offset-4",
};

const layoutStyles =
  "flex flex-col gap-8 max-lg:pb-10 lg:grid lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start lg:gap-x-12 " +
  "xl:grid-cols-[minmax(0,1fr)_22rem] xl:gap-x-16";

// The steps under each other, joined by a thin line behind their numbers.
const stepStyles =
  "relative flex gap-4 pb-6 last:pb-0 " +
  "not-last:before:absolute not-last:before:top-7 not-last:before:bottom-0 not-last:before:left-[0.8125rem] " +
  "not-last:before:w-px not-last:before:bg-border";
const stepMarkStyles =
  "grid size-6.5 shrink-0 place-items-center rounded-full text-[13px] leading-none font-semibold tabular-nums";
const stepMarks = {
  done: "bg-forest text-surface",
  now: "text-forest ring-[1.5px] ring-forest ring-inset",
  later: "text-muted-foreground ring-1 ring-input ring-inset",
};

const rowStyles = "flex items-baseline justify-between gap-4";

export function MarketplaceOrder() {
  const sent = useSentOrder();

  if (sent === undefined) {
    return (
      <div className="pb-10">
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
      <div className="min-w-0 space-y-7">
        <SentOrderMessage
          sent={sent}
          shopHref={marketplacePageHref}
          cartName="cart"
          headingTag="h2"
          styles={messageStyles}
        />

        <CheckoutSection id="next-title" title="What happens next">
          <Steps steps={steps} />
        </CheckoutSection>

        <CheckoutSection id="ordered-title" title={orders.length === 1 ? "What you ordered" : "Your orders"}>
          <CheckoutVendorOrders
            orders={orders}
            productOptions={request.productOptions}
            deliveryMethod={customer.deliveryMethod}
          />
        </CheckoutSection>
      </div>

      <section aria-labelledby="receipt-title" className={`${summaryPanelStyles} p-5 sm:p-6 lg:sticky lg:top-6`}>
        <h2 id="receipt-title" className="font-heading text-lg font-semibold">Order summary</h2>
        <p className={`${rowStyles} mt-4 text-[15px]`}>
          Order number <strong className="font-semibold tabular-nums">{request.reference}</strong>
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
            <dt className="font-semibold">Items total ({countItems(items)})</dt>
            <dd className="text-xl font-bold whitespace-nowrap">
              {formatCedis(cartSubtotal(items))}
            </dd>
          </div>
        </dl>

        <ReceiptDetails
          details={details}
          className="mt-5 space-y-4 border-t border-border pt-5 text-[15px] leading-6"
          nameClassName="text-sm text-muted-foreground"
        />
      </section>
    </div>
  );
}

function Steps({ steps }: { steps: OrderStep[] }) {
  return (
    <ol role="list" className="pt-1">
      {steps.map(({ title, text, state }, index) => (
        <li key={title} aria-current={state === "now" ? "step" : undefined} className={stepStyles}>
          <span className={`${stepMarkStyles} ${stepMarks[state]}`}>
            {state === "done" ? <Check aria-label="Done" strokeWidth={3} className="size-3.5" /> : index + 1}
          </span>
          <div className="text-[15px] leading-6">
            <p className={state === "later" ? "" : "font-medium"}>{title}</p>
            <p className="text-sm leading-5.5 text-muted-foreground">{text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
