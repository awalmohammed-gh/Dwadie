"use client";

import { ReceiptDetails } from "@/components/checkout/ReceiptDetails";
import {
  NoSentOrder,
  SentOrderMessage,
  type SentOrderMessageStyles,
} from "@/components/checkout/SentOrderMessage";
import { useSentOrder } from "@/components/checkout/useSentOrder";
import { ArtisanOrderLines } from "@/components/store-website/artisan/ArtisanOrderLines";
import { ArtisanWeave } from "@/components/store-website/artisan/ArtisanWeave";
import {
  artisanButtonStyles,
  artisanCardSides,
  artisanCardStyles,
  artisanDots,
  artisanPageHeadingStyles,
  artisanPageStyles,
} from "@/components/store-website/artisan/artisanStyles";
import { cartSubtotal } from "@/lib/cart";
import { formatCedis } from "@/lib/format-price";
import { orderTime, type OrderStep } from "@/lib/order-receipt";
import type { CartShop } from "@/lib/types";

// The page after an Artisan store's checkout, at /bolgaweavers/order (18.4):
// the same woven order card, now filled in, with what to do at its top.
//
// Client Component: it reads the order that was just sent (useSentOrder).

// ── Styles ───────────────────────────────────────────────────

const messageStyles: SentOrderMessageStyles = {
  heading: `${artisanPageHeadingStyles} text-balance`,
  text: "mt-3 max-w-[34rem] text-base leading-7 text-foreground/85",
  buttons: "mt-6 grid gap-3 sm:flex sm:flex-wrap",
  mainButton: artisanButtonStyles,
  secondButton:
    "inline-flex min-h-13 items-center justify-center rounded-lg border border-store-action px-7 " +
    "text-base font-semibold text-store-action transition-colors duration-150 hover:bg-store-action-soft",
  note: "mt-4 text-[15px] leading-6 text-foreground/75",
  link: "font-semibold text-store-action underline underline-offset-4",
};

const partStyles = `mt-8 border-t-2 pt-7 lg:mt-10 lg:pt-9 ${artisanDots}`;
const partHeadingStyles = "font-heading text-[22px] leading-7 font-semibold text-foreground lg:text-2xl";

// The steps hang on a thread of dots, each from a diamond of the weave. The
// thread runs down on phones and across from 640px.
const stepsStyles = "mt-8 grid gap-6 sm:mt-10 sm:grid-cols-3 sm:gap-0";
const stepStyles = "relative pl-9 sm:pt-9 sm:pr-5 sm:pl-0";
const threadStyles =
  "absolute max-sm:top-6 max-sm:-bottom-6 max-sm:left-[9px] max-sm:border-l-2 " +
  `sm:top-[9px] sm:right-0 sm:left-6 sm:border-t-2 ${artisanDots}`;
const diamondStyles = "absolute top-1 left-1 size-3 rotate-45 sm:top-1";
const diamondColours = {
  done: "bg-store-primary",
  now: "bg-store-accent ring-3 ring-store-accent/25",
  later: "border-2 border-foreground/45 bg-surface",
};

export function ArtisanOrder({ shop }: { shop: CartShop }) {
  const sent = useSentOrder(shop.slug);
  const [order] = sent?.request.orders ?? [];
  const shopHref = `${shop.href}/shop`;

  if (sent === undefined || order === undefined) {
    return (
      <div className={artisanPageStyles}>
        <div className={artisanCardStyles}>
          <ArtisanWeave />
          <div className={`py-12 lg:py-16 ${artisanCardSides}`}>
            <NoSentOrder shopName={shop.name} shopHref={shopHref} styles={messageStyles} />
          </div>
        </div>
      </div>
    );
  }

  const { request, steps, details } = sent;

  return (
    <div className={artisanPageStyles}>
      <div className={artisanCardStyles}>
        <ArtisanWeave />
        <div className={`pt-7 pb-10 lg:pt-11 lg:pb-14 ${artisanCardSides}`}>
          <SentOrderMessage sent={sent} shopHref={shopHref} cartName="cart" styles={messageStyles} />
          <Steps steps={steps} />

          <section aria-labelledby="order-card" className={partStyles}>
            <div className="flex items-baseline justify-between gap-4">
              <h2 id="order-card" className={partHeadingStyles}>
                Your order card
              </h2>
              <p className="font-semibold text-store-accent tabular-nums">
                <span className="sr-only">Order number: </span>
                {request.reference}
              </p>
            </div>
            <p className="mt-0.5 text-[15px] leading-6 text-foreground/75">{orderTime(request.writtenAt)}</p>

            <ArtisanOrderLines order={order} productOptions={request.productOptions} />
            <p className="mt-6 flex items-baseline justify-between gap-4 text-base">
              Items total
              <span className="font-heading text-[26px] leading-8 tabular-nums">
                {formatCedis(cartSubtotal(order.items))}
              </span>
            </p>
          </section>

          <ReceiptDetails
            details={details}
            className={`${partStyles} grid gap-x-8 gap-y-5 text-base leading-7 sm:grid-cols-2`}
            nameClassName="font-heading text-lg leading-7 font-semibold"
            linesClassName="text-foreground/85"
          />
        </div>
      </div>
    </div>
  );
}

function Steps({ steps }: { steps: OrderStep[] }) {
  return (
    <ol role="list" className={stepsStyles}>
      {steps.map(({ title, text, state }, index) => (
        <li key={title} aria-current={state === "now" ? "step" : undefined} className={stepStyles}>
          {index < steps.length - 1 && <span aria-hidden="true" className={threadStyles} />}
          <span aria-hidden="true" className={`${diamondStyles} ${diamondColours[state]}`} />
          <p className={`text-base leading-6 ${state === "now" ? "font-semibold" : ""}`}>
            {state === "done" && <span className="sr-only">Done: </span>}
            {title}
          </p>
          <p className="mt-0.5 text-[15px] leading-6 text-foreground/75">{text}</p>
        </li>
      ))}
    </ol>
  );
}
