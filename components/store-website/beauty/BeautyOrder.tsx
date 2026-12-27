"use client";

import { Check } from "lucide-react";
import { ReceiptDetails } from "@/components/checkout/ReceiptDetails";
import {
  NoSentOrder,
  SentOrderMessage,
  type SentOrderMessageStyles,
} from "@/components/checkout/SentOrderMessage";
import { useSentOrder } from "@/components/checkout/useSentOrder";
import { BeautyOrderItems } from "@/components/store-website/beauty/BeautyOrderItems";
import {
  beautyButtonStyles,
  beautyOutlineStyles,
  beautyPageHeadingStyles,
} from "@/components/store-website/beauty/beautyStyles";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { cartSubtotal } from "@/lib/cart";
import { formatCedis } from "@/lib/format-price";
import { orderTime, type OrderStep } from "@/lib/order-receipt";
import type { CartShop } from "@/lib/types";

// The page after a Beauty store's checkout, at /abenasnaturals/order (18.4): a
// soft blush panel with what to do now and the three steps, then the order and
// its details side by side on one white sheet.
//
// Client Component: it reads the order that was just sent (useSentOrder).

// ── Styles ───────────────────────────────────────────────────

const messageStyles: SentOrderMessageStyles = {
  heading: `${beautyPageHeadingStyles} text-store-primary! text-balance`,
  text: "mt-4 max-w-[32rem] text-base leading-7 text-foreground/85",
  buttons: "mt-7 grid gap-3 sm:flex sm:flex-wrap",
  mainButton: `${beautyButtonStyles} min-h-13!`,
  secondButton: `${beautyOutlineStyles} min-h-13! hover:bg-surface!`,
  note: "mt-4 max-w-[32rem] text-[15px] leading-6 text-foreground/80",
  link: "font-semibold text-store-primary underline underline-offset-4",
};

const panelStyles =
  "grid gap-9 bg-store-band px-4 py-9 max-sm:-mx-4 sm:rounded-control sm:px-8 " +
  "lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-center lg:gap-14 lg:px-14 lg:py-14";

// The steps on a white card, their round marks joined by a line.
const stepsStyles = "rounded-control bg-surface px-5 py-6 sm:px-7";
const stepStyles = "relative flex gap-4 pb-5 last:pb-0";
const stepLineStyles = "absolute top-7 bottom-0 left-[0.8125rem] w-0.5 bg-store-primary/15";
const stepMarkStyles = "relative grid size-7 shrink-0 place-items-center rounded-full border-2";
const stepMarkColours = {
  done: "border-store-primary bg-store-primary text-surface",
  now: "border-store-primary bg-surface before:size-2.5 before:rounded-full before:bg-store-primary",
  later: "border-store-primary/30 bg-surface",
};

const sheetStyles =
  "mt-6 rounded-control border border-store-primary/15 bg-surface max-sm:-mx-4 max-sm:rounded-none " +
  "max-sm:border-x-0 lg:mt-8 lg:grid lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]";
const sheetPartStyles = "px-4 py-7 sm:px-8 lg:px-14 lg:py-10";
const partHeadingStyles = "font-heading text-xl leading-snug font-semibold";

export function BeautyOrder({ shop }: { shop: CartShop }) {
  const sent = useSentOrder(shop.slug);
  const [order] = sent?.request.orders ?? [];
  const shopHref = `${shop.href}/shop`;

  if (sent === undefined || order === undefined) {
    return (
      <StoreContainer className="py-16 lg:py-24">
        <NoSentOrder shopName={shop.name} shopHref={shopHref} styles={messageStyles} />
      </StoreContainer>
    );
  }

  const { request, steps, details } = sent;

  return (
    <StoreContainer className="pb-14 sm:pt-6 lg:pt-10 lg:pb-20">
      <div className={panelStyles}>
        <SentOrderMessage sent={sent} shopHref={shopHref} cartName="bag" styles={messageStyles} />
        <Steps steps={steps} />
      </div>

      <div className={sheetStyles}>
        <section aria-labelledby="order-summary" className={sheetPartStyles}>
          <h2 id="order-summary" className={partHeadingStyles}>
            Your order
          </h2>
          <p className="mt-1 text-[15px] leading-6 text-muted-foreground">
            <span className="font-semibold text-foreground tabular-nums">
              <span className="sr-only">Order number: </span>
              {request.reference}
            </span>
            , {orderTime(request.writtenAt)}
          </p>

          <BeautyOrderItems
            order={order}
            productOptions={request.productOptions}
            className="space-y-5 py-7"
          />
          <p className="flex items-baseline justify-between gap-4 border-t border-store-primary/12 pt-5 text-xl font-semibold">
            <span>Items total</span>
            <span className="tabular-nums">{formatCedis(cartSubtotal(order.items))}</span>
          </p>
        </section>

        <section
          aria-labelledby="order-details"
          className={`${sheetPartStyles} border-store-primary/12 max-lg:border-t lg:border-l`}
        >
          <h2 id="order-details" className={partHeadingStyles}>
            Your details
          </h2>
          <ReceiptDetails
            details={details}
            className="mt-5 space-y-5 text-base leading-7"
            nameClassName="text-[15px] leading-6 text-muted-foreground"
          />
        </section>
      </div>
    </StoreContainer>
  );
}

function Steps({ steps }: { steps: OrderStep[] }) {
  return (
    <section aria-labelledby="order-steps" className={stepsStyles}>
      <h2 id="order-steps" className={partHeadingStyles}>
        What happens next
      </h2>
      <ol role="list" className="mt-5">
        {steps.map(({ title, text, state }, index) => (
          <li key={title} aria-current={state === "now" ? "step" : undefined} className={stepStyles}>
            {index < steps.length - 1 && <span aria-hidden="true" className={stepLineStyles} />}
            <span className={`${stepMarkStyles} ${stepMarkColours[state]}`}>
              {state === "done" && <Check aria-label="Done" strokeWidth={3} className="size-4" />}
            </span>
            <div>
              <p className={`text-base leading-7 ${state === "now" ? "font-semibold" : ""}`}>{title}</p>
              <p className="text-[15px] leading-6 text-foreground/80">{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
