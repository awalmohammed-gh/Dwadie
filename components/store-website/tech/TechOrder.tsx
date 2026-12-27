"use client";

import { ReceiptDetails } from "@/components/checkout/ReceiptDetails";
import {
  NoSentOrder,
  SentOrderMessage,
  type SentOrderMessageStyles,
} from "@/components/checkout/SentOrderMessage";
import { useSentOrder } from "@/components/checkout/useSentOrder";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { TechCheckoutOrder } from "@/components/store-website/tech/TechCheckoutOrder";
import {
  techCheckoutButtonStyles,
  techCheckoutLayoutStyles,
  techCheckoutOutlineStyles,
  techPageHeadingStyles,
} from "@/components/store-website/tech/techStyles";
import { orderTime, type OrderStep } from "@/lib/order-receipt";
import type { CartShop } from "@/lib/types";

// The page after a Tech store's checkout, at /kojosgadgets/order (18.4): a
// progress bar in three parts, what to do now, the order on the store's dark
// colour, and the details as a specification table.
//
// Client Component: it reads the order that was just sent (useSentOrder).

// ── Styles ───────────────────────────────────────────────────

const messageStyles: SentOrderMessageStyles = {
  heading: `${techPageHeadingStyles} lg:text-[2rem]! text-balance`,
  text: "mt-3 max-w-[36rem] text-base leading-7 text-foreground/85",
  buttons: "mt-6 flex flex-wrap gap-3",
  mainButton: techCheckoutButtonStyles,
  secondButton: techCheckoutOutlineStyles,
  note: "mt-4 text-[15px] leading-6 text-muted-foreground",
  link: "font-bold text-store-action underline underline-offset-4",
};

// The bar: one part for each step. Below 640px only the step the order is at
// has its words, under the whole bar.
const barStyles = "grid grid-cols-3 gap-x-1.5 sm:gap-x-3";
const barPartStyles = "h-2 rounded-full";
const barPartColours = {
  done: "bg-store-action",
  now: "bg-store-action/45",
  later: "bg-foreground/12",
};
const stepWordsStyles = "max-sm:sr-only sm:mt-3";
const stepTitleStyles = "text-[15px] leading-6 font-bold";
const stepTextStyles = "text-sm leading-5.5 text-muted-foreground";

const cardStyles = "rounded-xl border bg-surface p-5 sm:p-7";

// The specification table: a grey band on every second row.
const tableRowStyles =
  "px-4 py-3.5 text-[15px] leading-6 odd:bg-store-band/70 sm:grid sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-4 sm:px-7";

export function TechOrder({ shop }: { shop: CartShop }) {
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
  const table = [
    { name: "Order number", lines: [request.reference] },
    { name: "Written on", lines: [orderTime(request.writtenAt)] },
    ...details,
  ];

  return (
    <StoreContainer className="pt-6 pb-14 lg:pt-10 lg:pb-20">
      <Progress steps={steps} />

      <div className={`mt-6 lg:mt-9 ${techCheckoutLayoutStyles}`}>
        <div className={`${cardStyles} border-store-action ring-1 ring-store-action`}>
          <SentOrderMessage sent={sent} shopHref={shopHref} cartName="cart" styles={messageStyles} />
        </div>

        <TechCheckoutOrder
          order={order}
          productOptions={request.productOptions}
          isDelivery={request.customer.deliveryMethod === "delivery"}
          startsOpen
          className="lg:row-span-2"
        />

        <section
          aria-labelledby="order-details"
          className="overflow-hidden rounded-xl border border-border bg-surface"
        >
          <h2 id="order-details" className="px-4 py-4 font-heading text-lg font-bold sm:px-7">
            Order details
          </h2>
          <ReceiptDetails
            details={table}
            className="border-t border-border"
            rowClassName={tableRowStyles}
            nameClassName="text-muted-foreground"
            linesClassName="font-semibold"
          />
        </section>
      </div>
    </StoreContainer>
  );
}

function Progress({ steps }: { steps: OrderStep[] }) {
  const currentIndex = steps.findIndex(({ state }) => state === "now");
  const currentStep = steps[currentIndex];

  return (
    <div>
      <ol role="list" aria-label="Where your order is" className={barStyles}>
        {steps.map(({ title, text, state }) => (
          <li key={title} aria-current={state === "now" ? "step" : undefined}>
            <div aria-hidden="true" className={`${barPartStyles} ${barPartColours[state]}`} />
            <div className={stepWordsStyles}>
              <p className={`${stepTitleStyles} ${state === "later" ? "text-muted-foreground" : ""}`}>
                {title}
              </p>
              <p className={stepTextStyles}>{text}</p>
            </div>
          </li>
        ))}
      </ol>

      {currentStep !== undefined && (
        <div aria-hidden="true" className="mt-3 sm:hidden">
          <p className={stepTitleStyles}>
            Step {currentIndex + 1} of {steps.length}: {currentStep.title}
          </p>
          <p className={stepTextStyles}>{currentStep.text}</p>
        </div>
      )}
    </div>
  );
}
