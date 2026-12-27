"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  CheckoutAddressFields,
  CheckoutContactFields,
} from "@/components/checkout/CheckoutFields";
import { deliveryChoices } from "@/components/checkout/DeliveryMethodPicker";
import { useCheckout } from "@/components/checkout/useCheckout";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { BeautyCheckoutSummary } from "@/components/store-website/beauty/BeautyCheckoutSummary";
import {
  beautyArrowStyles,
  beautyButtonStyles,
  beautyPageHeadingStyles,
  beautyTextLinkStyles,
} from "@/components/store-website/beauty/beautyStyles";
import { Spinner } from "@/components/ui/Spinner";
import type { OptionsByProduct } from "@/lib/checkout";
import type { CartItem, CartShop } from "@/lib/types";

// A store's own checkout, e.g. /abenasnaturals/checkout (17.35), in the
// Beauty design. The form stands straight on the page, a line between its
// parts, with each part's name in a column of its own on wide screens. The
// order is on a blush panel that reaches the right edge of the window.
//
// Sending checks the details, then opens WhatsApp with the whole order written
// out (useCheckout).
//
// Client Component: it reads the saved bag and keeps what is typed.

type BeautyCheckoutProps = {
  shop: CartShop;
  /** What the products' options are called. */
  productOptions: OptionsByProduct;
  /** "Buy now": order only this. Left out, the store's bag is ordered. */
  buyNow?: CartItem;
  /** Where the shopper came from: the bag, or the product. */
  back: { label: string; href: string };
};

// ── Styles ───────────────────────────────────────────────────

// overflow-x-clip: the panel's colour is wider than the page on purpose.
const pageStyles = "isolate overflow-x-clip";
const layoutStyles = "lg:grid lg:grid-cols-[minmax(0,1fr)_22rem] xl:grid-cols-[minmax(0,1fr)_26rem]";

const formSideStyles = "pt-6 pb-4 lg:pt-10 lg:pr-9 lg:pb-20 xl:pr-14";

// From 1024px the colour runs from the panel's left edge to the window's right
// edge; on phones it reaches both edges.
const panelStyles =
  "relative -mx-4 bg-store-band px-4 py-10 sm:-mx-5 sm:px-5 lg:mx-0 lg:py-14 lg:pr-0 lg:pl-9 xl:pl-12 " +
  "lg:before:absolute lg:before:inset-y-0 lg:before:left-full lg:before:w-screen " +
  "lg:before:bg-store-band";

const partStyles =
  "border-t border-store-primary/15 py-8 lg:py-10 xl:grid xl:grid-cols-[10.5rem_minmax(0,1fr)] xl:gap-x-8";
const partHeadingStyles =
  "mb-5 font-heading text-xl leading-snug font-semibold text-foreground xl:mb-0";
const fieldsStyles =
  "grid grid-cols-1 items-start gap-x-5 gap-y-5 sm:grid-cols-2 [&_label]:text-sm " +
  "[&_label>span[aria-hidden]]:text-store-primary";

// Both ways to receive the order in one box, a line between them.
const methodsStyles =
  "divide-y divide-store-primary/15 overflow-hidden rounded-control border border-input bg-surface";
const methodStyles =
  "flex min-h-18 cursor-pointer items-center gap-4 px-4 py-3 transition-colors duration-150 " +
  "hover:bg-store-page has-checked:bg-store-band sm:px-5 " +
  "has-focus-visible:outline-2 has-focus-visible:-outline-offset-2 has-focus-visible:outline-store-primary";
const radioStyles =
  "grid size-5 shrink-0 appearance-none place-items-center rounded-full border-[1.5px] " +
  "border-input bg-surface before:size-2.5 before:rounded-full checked:border-store-primary " +
  "checked:before:bg-store-primary focus-visible:outline-none";

export function BeautyCheckout({ shop, productOptions, buyNow, back }: BeautyCheckoutProps) {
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
    <div className={pageStyles}>
      <StoreContainer>
        {/* noValidate: the page shows its own messages, not the browser's. */}
        <form noValidate onSubmit={checkout.submit} className={layoutStyles}>
          <div className={formSideStyles}>
            <Link href={back.href} className={beautyTextLinkStyles}>
              <ArrowLeft aria-hidden="true" className="size-4" />
              {back.label}
            </Link>
            <h1 className={`${beautyPageHeadingStyles} mt-3`}>Checkout</h1>
            <p className="mt-2 mb-8 max-w-[34rem] text-base leading-7 text-foreground/80 lg:mb-10">
              Fill in your details and we&apos;ll write the order out for you in WhatsApp.
            </p>

            <CheckoutPart id="checkout-contact" title="Your details">
              <div className={fieldsStyles}>
                <CheckoutContactFields {...fields} hasShortPhoneExample />
              </div>
            </CheckoutPart>

            <CheckoutPart id="checkout-method" title="Delivery method">
              <div role="radiogroup" aria-labelledby="checkout-method" className={methodsStyles}>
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
                      <span className="block text-[15px] leading-5 text-muted-foreground">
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
              <CheckoutPart id="checkout-address" title="Delivery address">
                <div className={fieldsStyles}>
                  <CheckoutAddressFields {...fields} />
                </div>
              </CheckoutPart>
            ) : (
              <CheckoutPart id="checkout-pickup" title="Where to collect">
                <p className="text-base leading-7 text-foreground/85">
                  <strong className="block font-semibold text-foreground">
                    {shop.name}, {shop.location}
                  </strong>
                  The exact place and time are agreed on WhatsApp.
                </p>
              </CheckoutPart>
            )}
          </div>

          <div className={panelStyles}>
            <BeautyCheckoutSummary
              order={order}
              productOptions={productOptions}
              deliveryMethod={values.deliveryMethod}
              canBeSent={checkout.canBeSent}
              sentHref={checkout.sentHref}
              onClearBag={checkout.clearCart}
            />
          </div>
        </form>
      </StoreContainer>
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
      <div className="min-w-0">{children}</div>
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
