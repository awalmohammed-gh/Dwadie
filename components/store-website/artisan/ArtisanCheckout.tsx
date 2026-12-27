"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Link from "next/link";
import {
  CheckoutAddressFields,
  CheckoutContactFields,
} from "@/components/checkout/CheckoutFields";
import { useCheckout, type StoreCheckoutProps } from "@/components/checkout/useCheckout";
import { ArtisanChoice } from "@/components/store-website/artisan/ArtisanChoice";
import { ArtisanGift } from "@/components/store-website/artisan/ArtisanGift";
import { ArtisanOrderLines } from "@/components/store-website/artisan/ArtisanOrderLines";
import { ArtisanSendOrder } from "@/components/store-website/artisan/ArtisanSendOrder";
import { ArtisanWeave } from "@/components/store-website/artisan/ArtisanWeave";
import {
  artisanButtonStyles,
  artisanCardSides,
  artisanDots,
  artisanFieldStyles,
  artisanTextLinkStyles,
} from "@/components/store-website/artisan/artisanStyles";
import { Spinner } from "@/components/ui/Spinner";
import { Textarea } from "@/components/ui/Textarea";
import type { DeliveryMethod } from "@/lib/checkout";
import type { CartShop } from "@/lib/types";

// An Artisan store's checkout, e.g. /bolgaweavers/checkout (17.55): one order
// card in the middle of the page, like the slip a workshop fills in.
//
//   the pieces             each with dots that lead to its price
//   Who is it for?         the shopper, or someone else as a gift
//   How should it reach..  sent, or collected
//   Your details
//   the total and the button
//
// Sending checks the details, then opens WhatsApp with the whole order written
// out (useCheckout).
//
// Client Component: it reads the saved cart and keeps what is typed.

const recipientAnswers: { value: "me" | "gift"; label: string }[] = [
  { value: "me", label: "For me" },
  { value: "gift", label: "It's a gift" },
];

const receivingAnswers: { value: DeliveryMethod; label: string }[] = [
  { value: "delivery", label: "Send it" },
  { value: "pickup", label: "I will collect it" },
];

// ── Styles ───────────────────────────────────────────────────

// Phones: the card reaches the screen's edges. Wider: it stands on the page's
// cream, 760px wide at most.
const pageStyles = "sm:px-5 sm:py-10 lg:py-16";
const cardStyles =
  "mx-auto max-w-[47.5rem] bg-surface sm:shadow-[0_0_0_1px_rgb(0_0_0/0.08),0_18px_40px_-28px_rgb(0_0_0/0.35)]";

const headingStyles =
  "font-heading text-[1.75rem] leading-tight font-semibold tracking-[-0.01em] text-foreground lg:text-[2.5rem]";
const partHeadingStyles = "font-heading text-[22px] leading-7 font-semibold text-foreground lg:text-2xl";
const fieldsStyles = "mt-5 grid grid-cols-1 items-start gap-x-5 gap-y-5 sm:grid-cols-2";

export function ArtisanCheckout({ shop, productOptions, buyNow, back }: StoreCheckoutProps) {
  const checkout = useCheckout({ shops: [shop], buyNow, asksAddressFirst: true });
  const { values, errors, change } = checkout;
  const [order] = checkout.orders;
  const fields = { values, errors, change };

  if (!checkout.isReady) {
    return (
      <div className="flex justify-center py-32">
        <Spinner label="Loading your order" />
      </div>
    );
  }

  if (order === undefined) {
    return <EmptyCard shop={shop} takesFocus={checkout.clearedHere} />;
  }

  const isDelivery = values.deliveryMethod === "delivery";

  return (
    <div className={pageStyles}>
      {/* noValidate: the page shows its own messages, not the browser's. */}
      <form
        noValidate
        onSubmit={checkout.submit}
        className={`${cardStyles} ${artisanFieldStyles}`}
      >
        <ArtisanWeave />

        <section aria-labelledby="checkout-order" className={`pt-6 lg:pt-11 ${artisanCardSides}`}>
          <div className="flex items-baseline justify-between gap-4">
            <h1 id="checkout-order" className={headingStyles}>
              Your order card
            </h1>
            <Link href={back.href} className={artisanTextLinkStyles}>
              {buyNow === undefined ? "Edit cart" : back.label}
            </Link>
          </div>
          <ArtisanOrderLines order={order} productOptions={productOptions} />
        </section>

        <CardPart id="checkout-recipient" title="Who is it for?">
          <ArtisanChoice
            name="recipient"
            labelledBy="checkout-recipient"
            answers={recipientAnswers}
            chosen={values.isGift ? "gift" : "me"}
            onChoose={(recipient) => change("isGift", recipient === "gift")}
          />
          {values.isGift && <ArtisanGift {...fields} shopName={shop.name} />}
        </CardPart>

        <CardPart
          id="checkout-receiving"
          title={values.isGift ? "How should it reach them?" : "How should it reach you?"}
        >
          <ArtisanChoice
            name="deliveryMethod"
            labelledBy="checkout-receiving"
            answers={receivingAnswers}
            chosen={values.deliveryMethod}
            onChoose={(method) => change("deliveryMethod", method)}
          />
          {isDelivery && (
            <div className={fieldsStyles}>
              <CheckoutAddressFields {...fields} />
            </div>
          )}
          {!isDelivery && (
            <p className="mt-5 text-base leading-7 text-foreground/80">
              <strong className="block font-semibold text-foreground">
                {shop.name}, {shop.location}
              </strong>
              The exact place and time are agreed on WhatsApp.
            </p>
          )}
        </CardPart>

        <CardPart id="checkout-contact" title="Your details">
          <div className={fieldsStyles}>
            <CheckoutContactFields {...fields} hasShortPhoneExample />
            <Textarea
              label={
                <>
                  A note for the shop{" "}
                  <span className="font-normal text-muted-foreground">(optional)</span>
                </>
              }
              name="notes"
              placeholder="e.g. a colour you prefer, or the day you need it."
              value={values.notes}
              onChange={(event) => change("notes", event.target.value)}
              className="sm:col-span-2 [&_textarea]:min-h-20"
            />
          </div>
        </CardPart>

        <ArtisanSendOrder
          items={order.items}
          shopName={shop.name}
          isDelivery={isDelivery}
          canBeSent={checkout.canBeSent}
          sentHref={checkout.sentHref}
          onClearCart={checkout.clearCart}
        />
      </form>
    </div>
  );
}

type CardPartProps = {
  id: string;
  title: string;
  children: ReactNode;
};

/** One question on the card, under a line of dots. */
function CardPart({ id, title, children }: CardPartProps) {
  return (
    <section aria-labelledby={id} className={artisanCardSides}>
      <div className={`mt-8 border-t-2 pt-7 lg:mt-10 lg:pt-9 ${artisanDots}`}>
        <h2 id={id} className={partHeadingStyles}>
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}

/** Nothing to order. When the shopper emptied the cart here, the keyboard
    moves to the heading, because the button it was on is gone. */
function EmptyCard({ shop, takesFocus }: { shop: CartShop; takesFocus: boolean }) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (takesFocus) {
      heading.current?.focus();
    }
  }, [takesFocus]);

  return (
    <div className={pageStyles}>
      <div className={cardStyles}>
        <ArtisanWeave />
        <div className={`py-12 lg:py-16 ${artisanCardSides}`}>
          <h1 ref={heading} tabIndex={-1} className={`${headingStyles} focus:outline-none`}>
            Your cart is empty
          </h1>
          <p className="mt-3 max-w-[34rem] text-base leading-7 text-foreground/85">
            Add something first, then come back here to order it.
          </p>
          <Link href={`${shop.href}/shop`} className={`${artisanButtonStyles} mt-7`}>
            Go to the shop
          </Link>
        </div>
      </div>
    </div>
  );
}
