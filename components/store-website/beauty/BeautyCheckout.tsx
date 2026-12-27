"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  CheckoutAddressFields,
  CheckoutContactFields,
} from "@/components/checkout/CheckoutFields";
import { deliveryChoices } from "@/components/checkout/DeliveryMethodPicker";
import { useCheckout, type StoreCheckoutProps } from "@/components/checkout/useCheckout";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { BeautyCheckoutSummary } from "@/components/store-website/beauty/BeautyCheckoutSummary";
import {
  beautyArrowStyles,
  beautyButtonStyles,
  beautyPageHeadingStyles,
  beautyTextLinkStyles,
} from "@/components/store-website/beauty/beautyStyles";
import { Spinner } from "@/components/ui/Spinner";
import { cartSubtotal } from "@/lib/cart";
import { formatCedis } from "@/lib/format-price";
import type { CartShop } from "@/lib/types";

// A Beauty store's checkout, e.g. /abenasnaturals/checkout (17.35): three
// numbered parts on one white sheet, and beside it the order with the button
// that sends it, which stays in view while the form scrolls.
//
// Sending checks the details, then opens WhatsApp with the whole order written
// out (useCheckout).
//
// Client Component: it reads the saved bag and keeps what is typed.

// ── Styles ───────────────────────────────────────────────────

const layoutStyles =
  "mt-6 grid gap-6 lg:mt-8 lg:grid-cols-[minmax(0,1fr)_24rem] lg:items-start lg:gap-8 " +
  "xl:grid-cols-[minmax(0,1fr)_26.5rem]";

// Phones: what is being ordered, above the form.
const orderLinkStyles =
  "mt-5 flex min-h-13 items-center justify-between gap-4 rounded-control bg-store-band px-4 " +
  "text-[15px] font-medium text-foreground lg:hidden";

const sheetStyles =
  "divide-y divide-store-primary/12 rounded-control border border-store-primary/15 bg-surface " +
  "max-sm:-mx-4 max-sm:rounded-none max-sm:border-x-0";
const partStyles = "px-4 py-7 sm:px-7 lg:px-9 lg:py-9";
const partHeadingStyles =
  "mb-5 flex items-center gap-3 font-heading text-xl leading-snug font-semibold text-foreground";
const numberStyles =
  "grid size-7 shrink-0 place-items-center rounded-full bg-store-primary font-sans text-sm " +
  "leading-none font-semibold text-surface";
const fieldsStyles = "grid grid-cols-1 items-start gap-5 sm:grid-cols-2 [&_label]:text-sm";

const methodStyles =
  "flex min-h-20 cursor-pointer items-center gap-3.5 rounded-control border border-input px-4 py-3 " +
  "transition-colors duration-150 hover:border-store-primary " +
  "has-checked:border-store-primary has-checked:bg-store-band/60 has-checked:ring-1 " +
  "has-checked:ring-store-primary has-focus-visible:outline-2 has-focus-visible:outline-offset-2 " +
  "has-focus-visible:outline-store-primary";
const radioStyles =
  "grid size-5 shrink-0 appearance-none place-items-center rounded-full border-[1.5px] " +
  "border-input bg-surface before:size-2.5 before:rounded-full checked:border-store-primary " +
  "checked:before:bg-store-primary focus-visible:outline-none";

export function BeautyCheckout({ shop, productOptions, buyNow, back }: StoreCheckoutProps) {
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
    return <NothingToOrder shop={shop} takesFocus={checkout.clearedHere} />;
  }

  return (
    <StoreContainer className="pt-4 pb-14 lg:pt-8 lg:pb-20">
      <Link href={back.href} className={beautyTextLinkStyles}>
        <ArrowLeft aria-hidden="true" className="size-4" />
        {back.label}
      </Link>
      <h1 className={`${beautyPageHeadingStyles} mt-1`}>Checkout</h1>
      <p className="mt-2 max-w-[36rem] text-base leading-7 text-foreground/80">
        Fill in your details and we&apos;ll write the order out for you in WhatsApp.
      </p>

      <a href="#checkout-summary" className={orderLinkStyles}>
        <span className="underline underline-offset-4">See your order</span>
        <span className="font-semibold tabular-nums">{formatCedis(cartSubtotal(order.items))}</span>
      </a>

      {/* noValidate: the page shows its own messages, not the browser's. */}
      <form noValidate onSubmit={checkout.submit} className={layoutStyles}>
        <div className={sheetStyles}>
          <CheckoutPart id="checkout-contact" number={1} title="Your details">
            <div className={fieldsStyles}>
              <CheckoutContactFields {...fields} hasShortPhoneExample />
            </div>
          </CheckoutPart>

          <CheckoutPart id="checkout-method" number={2} title="Delivery method">
            <div
              role="radiogroup"
              aria-labelledby="checkout-method"
              className="grid gap-3 sm:grid-cols-2 sm:gap-5"
            >
              {deliveryChoices.map(({ method, name, explanation, Icon }) => (
                <label key={method} className={methodStyles}>
                  <input
                    type="radio"
                    name="deliveryMethod"
                    value={method}
                    checked={values.deliveryMethod === method}
                    onChange={() => change("deliveryMethod", method)}
                    className={radioStyles}
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block text-base leading-6 font-semibold">{name}</span>
                    <span className="block text-sm leading-5 text-muted-foreground">
                      {explanation}
                    </span>
                  </span>
                  <Icon
                    aria-hidden="true"
                    strokeWidth={1.5}
                    className="size-6 shrink-0 text-store-primary"
                  />
                </label>
              ))}
            </div>
          </CheckoutPart>

          {values.deliveryMethod === "delivery" ? (
            <CheckoutPart id="checkout-address" number={3} title="Delivery address">
              <div className={fieldsStyles}>
                <CheckoutAddressFields {...fields} />
              </div>
            </CheckoutPart>
          ) : (
            <CheckoutPart id="checkout-pickup" number={3} title="Where to collect">
              <p className="text-base leading-7 text-foreground/85">
                <strong className="block font-semibold text-foreground">
                  {shop.name}, {shop.location}
                </strong>
                The exact place and time are agreed on WhatsApp.
              </p>
            </CheckoutPart>
          )}
        </div>

        <BeautyCheckoutSummary
          order={order}
          productOptions={productOptions}
          deliveryMethod={values.deliveryMethod}
          canBeSent={checkout.canBeSent}
          sentHref={checkout.sentHref}
          bagHref={buyNow === undefined ? `${shop.href}/cart` : undefined}
          onClearBag={checkout.clearCart}
        />
      </form>
    </StoreContainer>
  );
}

type CheckoutPartProps = {
  id: string;
  number: number;
  title: string;
  children: ReactNode;
};

function CheckoutPart({ id, number, title, children }: CheckoutPartProps) {
  return (
    <section aria-labelledby={id} className={partStyles}>
      <h2 className={partHeadingStyles}>
        <span aria-hidden="true" className={numberStyles}>
          {number}
        </span>
        <span id={id}>{title}</span>
      </h2>
      {children}
    </section>
  );
}

/** The bag is empty. After "Clear bag" the keyboard moves here, because the
    button it was on is gone. */
function NothingToOrder({ shop, takesFocus }: { shop: CartShop; takesFocus: boolean }) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (takesFocus) {
      headingRef.current?.focus();
    }
  }, [takesFocus]);

  return (
    <StoreContainer className="py-16 lg:py-24">
      <h1
        ref={headingRef}
        tabIndex={-1}
        className={`${beautyPageHeadingStyles} focus:outline-none`}
      >
        Your shopping bag is empty
      </h1>
      <p className="mt-3 max-w-[34rem] text-lg leading-8 text-foreground/85">
        Add something to your bag first, then come back here to order it.
      </p>
      <Link href={`${shop.href}/shop`} className={`${beautyButtonStyles} mt-7`}>
        Shop all products
        <ArrowRight aria-hidden="true" className={beautyArrowStyles} />
      </Link>
    </StoreContainer>
  );
}
