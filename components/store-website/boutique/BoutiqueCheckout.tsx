"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Link from "next/link";
import {
  CheckoutAddressFields,
  CheckoutContactFields,
} from "@/components/checkout/CheckoutFields";
import { useCheckout, type StoreCheckoutProps } from "@/components/checkout/useCheckout";
import { BoutiqueCheckoutOrder } from "@/components/store-website/boutique/BoutiqueCheckoutOrder";
import { BoutiqueQuestions } from "@/components/store-website/boutique/BoutiqueQuestions";
import { BoutiqueSendOrder } from "@/components/store-website/boutique/BoutiqueSendOrder";
import {
  boutiqueButtonStyles,
  boutiqueFieldStyles,
  boutiqueHeadingStyles,
} from "@/components/store-website/boutique/boutiqueStyles";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { Spinner } from "@/components/ui/Spinner";
import { Textarea } from "@/components/ui/Textarea";
import { fashionChoicesFor, orderHasSizes, type DeliveryMethod } from "@/lib/checkout";
import type { CartShop } from "@/lib/types";

// A Boutique store's checkout, e.g. /amasfashion/checkout (17.54), laid out
// like an open lookbook: the pieces in large photos on the left page, and one
// calm form on the right page.
//
// From 1024px the photos stay in view while the form moves. Below that they
// come first, in a row to swipe, and the total and the button stay at the
// bottom of the screen.
//
// Sending checks the details, then opens WhatsApp with the whole order written
// out (useCheckout).
//
// Client Component: it reads the saved cart and keeps what is typed.

const receivingChoices: { method: DeliveryMethod; name: string }[] = [
  { method: "delivery", name: "Deliver to me" },
  { method: "pickup", name: "I will collect it" },
];

// ── Styles ───────────────────────────────────────────────────

// The two pages of the spread. Their outer edges line up with the rest of the
// website (StoreContainer: 1320px wide, 48px inside it).
const spreadStyles = "@container";
const pagesStyles = "grid grid-cols-1 lg:grid-cols-2";
const photoPageStyles =
  "min-w-0 bg-store-band px-4 pt-3 pb-6 sm:px-5 " +
  "lg:pt-0 lg:pb-0 lg:pr-10 lg:pl-8 xl:pr-14 xl:pl-[max(3rem,calc((100cqw-82.5rem)/2+3rem))]";
const photosInView = "lg:sticky lg:top-0 lg:py-8";
const formPageStyles =
  "min-w-0 px-4 pt-9 sm:px-5 " +
  "lg:pt-12 lg:pb-20 lg:pr-8 lg:pl-10 xl:pr-[max(3rem,calc((100cqw-82.5rem)/2+3rem))] xl:pl-14";

// How to receive the order: two words on a thin line. The chosen one is
// underlined in the store's colour.
const receivingStyles = "mt-7 flex gap-7 border-b border-foreground/20 lg:mt-9";
const receivingChoiceStyles =
  "-mb-px inline-flex min-h-12 cursor-pointer items-center border-b-2 border-transparent text-base " +
  "text-foreground/75 transition-colors duration-150 hover:text-store-action " +
  "has-checked:border-store-action has-checked:font-semibold has-checked:text-store-action " +
  "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-store-action";

const partStyles = "mt-10 lg:mt-12";
const partHeadingStyles = "font-heading text-xl leading-tight text-foreground lg:text-2xl";
const fieldsStyles = "mt-5 grid grid-cols-1 items-start gap-x-8 gap-y-6 sm:grid-cols-2";

export function BoutiqueCheckout({ shop, productOptions, buyNow, back }: StoreCheckoutProps) {
  const checkout = useCheckout({ shops: [shop], buyNow });
  const { values, errors, change } = checkout;
  const [order] = checkout.orders;
  const fields = { values, errors, change };

  if (!checkout.isReady) {
    return (
      <StoreContainer className="flex justify-center py-32">
        <Spinner label="Loading your order" />
      </StoreContainer>
    );
  }

  if (order === undefined) {
    return <EmptyCart shop={shop} takesFocus={checkout.clearedHere} />;
  }

  const isDelivery = values.deliveryMethod === "delivery";
  const questions = fashionChoicesFor(orderHasSizes(order, productOptions));

  return (
    <div className={spreadStyles}>
      <div className={pagesStyles}>
        <div className={photoPageStyles}>
          <div className={photosInView}>
            <BoutiqueCheckoutOrder
              order={order}
              productOptions={productOptions}
              isDelivery={isDelivery}
              back={buyNow === undefined ? { label: "Edit cart", href: back.href } : back}
            />
          </div>
        </div>

        {/* noValidate: the page shows its own messages, not the browser's. */}
        <form
          noValidate
          onSubmit={checkout.submit}
          className={`${formPageStyles} ${boutiqueFieldStyles}`}
        >
          <h1 className={boutiqueHeadingStyles}>Complete your order</h1>

          <div role="radiogroup" aria-label="How to receive your order" className={receivingStyles}>
            {receivingChoices.map(({ method, name }) => (
              <label key={method} className={receivingChoiceStyles}>
                <input
                  type="radio"
                  name="deliveryMethod"
                  value={method}
                  checked={values.deliveryMethod === method}
                  onChange={() => change("deliveryMethod", method)}
                  className="sr-only"
                />
                {name}
              </label>
            ))}
          </div>

          <CheckoutPart id="checkout-contact" title="Your details">
            <div className={fieldsStyles}>
              <CheckoutContactFields {...fields} hasShortPhoneExample />
            </div>
          </CheckoutPart>

          {isDelivery && (
            <CheckoutPart id="checkout-address" title="Where to deliver">
              <div className={fieldsStyles}>
                <CheckoutAddressFields {...fields} />
              </div>
            </CheckoutPart>
          )}
          {!isDelivery && (
            <CheckoutPart id="checkout-collect" title="Where to collect">
              <p className="mt-3 text-base leading-7 text-foreground/80">
                <strong className="block font-semibold text-foreground">
                  {shop.name}, {shop.location}
                </strong>
                The exact place and time are agreed on WhatsApp.
              </p>
            </CheckoutPart>
          )}

          <CheckoutPart id="checkout-questions" title="Anything to ask first?">
            <p className="mt-2 mb-5 text-[15px] leading-6 text-foreground/80">
              Tick what you would like to know. {shop.name} answers on WhatsApp.
            </p>
            <BoutiqueQuestions choices={questions} values={values} change={change} />
            <Textarea
              label={
                <>
                  A note for the shop{" "}
                  <span className="font-normal text-muted-foreground">(optional)</span>
                </>
              }
              name="notes"
              placeholder="e.g. I need it before Saturday."
              value={values.notes}
              onChange={(event) => change("notes", event.target.value)}
              className="mt-7"
            />
          </CheckoutPart>

          <BoutiqueSendOrder
            items={order.items}
            shopName={shop.name}
            canBeSent={checkout.canBeSent}
            sentHref={checkout.sentHref}
            onClearCart={checkout.clearCart}
          />
        </form>
      </div>
    </div>
  );
}

type CheckoutPartProps = {
  id: string;
  title: string;
  children: ReactNode;
};

function CheckoutPart({ id, title, children }: CheckoutPartProps) {
  return (
    <section aria-labelledby={id} className={partStyles}>
      <h2 id={id} className={partHeadingStyles}>
        {title}
      </h2>
      {children}
    </section>
  );
}

/** Nothing to order. When the shopper emptied the cart here, the keyboard
    moves to the heading, because the button it was on is gone. */
function EmptyCart({ shop, takesFocus }: { shop: CartShop; takesFocus: boolean }) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (takesFocus) {
      heading.current?.focus();
    }
  }, [takesFocus]);

  return (
    <StoreContainer className="py-16 lg:py-24">
      <h1 ref={heading} tabIndex={-1} className={`${boutiqueHeadingStyles} focus:outline-none`}>
        Your cart is empty
      </h1>
      <p className="mt-3 max-w-[34rem] text-base leading-7 text-foreground/85">
        Add something first, then come back here to order it.
      </p>
      <Link href={`${shop.href}/shop`} className={`${boutiqueButtonStyles} mt-7`}>
        Go to the shop
      </Link>
    </StoreContainer>
  );
}
