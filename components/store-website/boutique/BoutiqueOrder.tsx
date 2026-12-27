"use client";

import { Check } from "lucide-react";
import { ReceiptDetails } from "@/components/checkout/ReceiptDetails";
import {
  NoSentOrder,
  SentOrderMessage,
  type SentOrderMessageStyles,
} from "@/components/checkout/SentOrderMessage";
import { useSentOrder } from "@/components/checkout/useSentOrder";
import { BoutiqueCheckoutOrder } from "@/components/store-website/boutique/BoutiqueCheckoutOrder";
import {
  boutiqueButtonStyles,
  boutiqueFormPageStyles,
  boutiqueHeadingStyles,
  boutiquePhotoPageStyles,
  boutiqueSpreadStyles,
} from "@/components/store-website/boutique/boutiqueStyles";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { orderTime, type OrderStep } from "@/lib/order-receipt";
import type { CartShop } from "@/lib/types";

// The page after a Boutique store's checkout, at /amasfashion/order (18.4): the
// same open lookbook as the checkout, with the pieces in large photos on the
// left page and what happens next on the right one. On phones and tablets what
// to do comes first.
//
// Client Component: it reads the order that was just sent (useSentOrder).

// ── Styles ───────────────────────────────────────────────────

const messageStyles: SentOrderMessageStyles = {
  heading: `${boutiqueHeadingStyles} text-balance`,
  text: "mt-4 max-w-[32rem] text-base leading-7 text-foreground/85",
  buttons: "mt-7 grid gap-3 sm:flex sm:flex-wrap",
  mainButton: `${boutiqueButtonStyles} min-h-13!`,
  secondButton:
    "inline-flex min-h-13 items-center justify-center rounded-sm border border-store-action px-7 " +
    "text-[15px] font-semibold text-store-action transition-colors duration-150 " +
    "hover:bg-store-action hover:text-surface",
  note: "mt-4 max-w-[32rem] text-[15px] leading-6 text-foreground/75",
  link: "font-semibold text-store-action underline underline-offset-4",
};

const wordsPageStyles = `${boutiqueFormPageStyles} max-lg:pb-12`;
const partStyles = "mt-10 lg:mt-12";
const partHeadingStyles = "font-heading text-xl leading-tight text-foreground lg:text-2xl";

// The steps: small circles joined by a thin line.
const stepStyles = "relative flex gap-4 pb-6 last:pb-0";
const stepLineStyles = "absolute top-8 bottom-0 left-[0.9375rem] w-px bg-foreground/25";
const stepMarkStyles =
  "grid size-8 shrink-0 place-items-center rounded-full border font-heading text-[15px] leading-none tabular-nums";
const stepMarkColours = {
  done: "border-store-action bg-store-action text-surface",
  now: "border-store-action text-store-action ring-1 ring-store-action",
  later: "border-foreground/40 text-foreground/75",
};

// Each detail on a thin line, its name on the left from 640px.
const detailStyles = "border-b border-foreground/15 py-4 sm:grid sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-6";

export function BoutiqueOrder({ shop }: { shop: CartShop }) {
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
    <div className="@container">
      <div className={boutiqueSpreadStyles}>
        <div className={wordsPageStyles}>
          <SentOrderMessage sent={sent} shopHref={shopHref} cartName="cart" styles={messageStyles} />

          <Steps steps={steps} />

          <section aria-labelledby="order-details" className={partStyles}>
            <h2 id="order-details" className={partHeadingStyles}>
              What you filled in
            </h2>
            <ReceiptDetails
              details={details}
              className="mt-3"
              rowClassName={detailStyles}
              nameClassName="text-[15px] leading-7 text-foreground/75"
              linesClassName="text-base leading-7"
            />
          </section>
        </div>

        <div className={`${boutiquePhotoPageStyles} lg:order-first`}>
          <div className="lg:sticky lg:top-0 lg:py-10">
            <BoutiqueCheckoutOrder
              order={order}
              productOptions={request.productOptions}
              isDelivery={request.customer.deliveryMethod === "delivery"}
              hasTotalOnPhones
              aside={
                <p className="flex min-h-11 items-center text-[15px] font-semibold tabular-nums">
                  <span className="sr-only">Order number: </span>
                  {request.reference}
                </p>
              }
            />
            <p className="mt-2 text-sm leading-5 text-foreground/75">{orderTime(request.writtenAt)}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Steps({ steps }: { steps: OrderStep[] }) {
  return (
    <section aria-labelledby="order-steps" className={partStyles}>
      <h2 id="order-steps" className={partHeadingStyles}>
        What happens next
      </h2>
      <ol role="list" className="mt-5">
        {steps.map(({ title, text, state }, index) => (
          <li key={title} aria-current={state === "now" ? "step" : undefined} className={stepStyles}>
            {index < steps.length - 1 && <span aria-hidden="true" className={stepLineStyles} />}
            <span className={`${stepMarkStyles} ${stepMarkColours[state]}`}>
              {state === "done" ? <Check aria-label="Done" className="size-4" /> : index + 1}
            </span>
            <div className="pt-0.5">
              <p className={`text-base leading-7 ${state === "now" ? "font-semibold" : ""}`}>{title}</p>
              <p className="text-[15px] leading-6 text-foreground/75">{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
