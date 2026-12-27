"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CircleMinus,
  MapPin,
  MessageCircle,
  NotebookPen,
  PackageSearch,
  Repeat2,
  Store,
  Truck,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import {
  CheckoutAddressFields,
  CheckoutContactFields,
} from "@/components/checkout/CheckoutFields";
import { useCheckout, type StoreCheckoutProps } from "@/components/checkout/useCheckout";
import { FreshCheckoutBasket } from "@/components/store-website/fresh/FreshCheckoutBasket";
import { FreshSendOrder } from "@/components/store-website/fresh/FreshSendOrder";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { Spinner } from "@/components/ui/Spinner";
import { Textarea } from "@/components/ui/Textarea";
import type { DeliveryMethod, RunsOutChoice } from "@/lib/checkout";
import type { CartShop } from "@/lib/types";

// A Fresh store's checkout, e.g. /kofissnacks/checkout (17.41): delivery or
// pickup first, then the basket, which can be changed here, the address, what
// to do if an item runs out and a note.
//
// From 1024px the basket stands beside the form and stays in view, with the
// button that sends the order. Below that it comes first, and the total and
// the button stay at the bottom of the screen.
//
// Sending checks the details, then opens WhatsApp with the whole order written
// out (useCheckout).
//
// Client Component: it reads the saved basket and keeps what is typed.

type Choice<Value> = {
  value: Value;
  name: string;
  Icon: LucideIcon;
};

const deliveryMethods: Choice<DeliveryMethod>[] = [
  { value: "delivery", name: "Delivery", Icon: Truck },
  { value: "pickup", name: "Pickup", Icon: Store },
];

const runsOutChoices: Choice<RunsOutChoice>[] = [
  { value: "ask", name: "Message me first", Icon: MessageCircle },
  { value: "swap", name: "Swap for something similar", Icon: Repeat2 },
  { value: "leaveOut", name: "Leave it out", Icon: CircleMinus },
];

// ── Styles ───────────────────────────────────────────────────

const pageHeadingStyles =
  "font-heading text-[1.75rem] leading-tight font-extrabold tracking-tight text-foreground lg:text-4xl";
const backLinkStyles =
  "inline-flex min-h-11 items-center gap-2 rounded-control text-[15px] font-semibold text-store-primary hover:underline";

// The ring round a choice the keyboard is on.
const choiceFocusStyles =
  "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-store-primary";

// Delivery or pickup: one wide switch with two halves. The chosen half is
// filled with the store's colour.
const switchStyles = "mt-5 grid max-w-xl grid-cols-2 gap-1.5 rounded-2xl bg-store-band p-1.5 lg:mt-6";
const switchHalfStyles =
  "flex min-h-14 cursor-pointer items-center justify-center gap-2.5 rounded-xl font-heading text-base " +
  "font-bold text-store-primary transition-colors duration-150 hover:bg-surface " +
  `has-checked:bg-store-primary has-checked:text-surface ${choiceFocusStyles}`;

// One column below 1024px, basket first. The form comes first in the page's
// code at every size, so the button that sends the order is always last for
// the keyboard and for screen readers.
const layoutStyles =
  "mt-5 flex flex-col gap-5 lg:mt-7 lg:grid lg:grid-cols-[minmax(0,1fr)_25rem] lg:items-start lg:gap-7 " +
  "xl:grid-cols-[minmax(0,1fr)_27rem]";
const basketPlaceStyles = "max-lg:order-first lg:sticky lg:top-6";

const formStyles = "divide-y divide-border rounded-2xl border border-border bg-surface";
const partStyles = "px-4 py-6 sm:px-6 lg:px-8 lg:py-8";
const partHeadingStyles =
  "mb-4 flex items-center gap-2.5 font-heading text-lg leading-snug font-bold text-foreground lg:mb-5 lg:text-xl";
// Boxes the keyboard moves to stop above the bar at the bottom of a phone.
const fieldsStyles =
  "grid grid-cols-1 items-start gap-5 sm:grid-cols-2 [&_label]:text-sm " +
  "[&_:is(input,select,textarea,button)]:scroll-mb-32";

// What to do if an item runs out: three boxes, under each other on phones.
const runsOutStyles =
  "flex min-h-14 cursor-pointer items-center gap-3 rounded-xl border border-input px-4 py-3 text-[15px] leading-5 " +
  "font-semibold text-foreground transition-colors duration-150 hover:border-store-primary " +
  "sm:min-h-26 sm:flex-col sm:items-start sm:justify-between " +
  "has-checked:border-store-primary has-checked:bg-store-band has-checked:ring-1 has-checked:ring-store-primary " +
  `scroll-mb-32 ${choiceFocusStyles}`;

// Total and button at the bottom of phones and tablets. It rests at the end
// of the form, above the footer, once the shopper gets there.
const bottomBarStyles =
  "sticky bottom-0 z-20 -mx-4 mt-6 border-t border-border bg-surface px-4 pt-3 " +
  "pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_-16px_rgb(0_0_0/0.35)] sm:-mx-5 sm:px-5 lg:hidden";

export function FreshCheckout({ shop, productOptions, buyNow, back }: StoreCheckoutProps) {
  const checkout = useCheckout({
    shops: [shop],
    buyNow,
    startValues: { ifRunsOut: "ask" },
    asksAddressFirst: true,
  });
  const { values, errors, change } = checkout;
  const [order] = checkout.orders;
  const fields = { values, errors, change };

  // What screen readers are told after an item is removed. The last item's
  // button is gone, so the keyboard moves to a heading (see the two places
  // that read it).
  const [removedItem, setRemovedItem] = useState("");
  const basketHeading = useRef<HTMLHeadingElement>(null);

  function handleRemoved(name: string) {
    setRemovedItem(name);
    basketHeading.current?.focus();
  }

  if (!checkout.isReady) {
    return (
      <StoreContainer className="flex justify-center py-32">
        <Spinner label="Loading your order" />
      </StoreContainer>
    );
  }

  if (order === undefined) {
    return <EmptyBasket shop={shop} takesFocus={checkout.clearedHere || removedItem !== ""} />;
  }

  const sending = {
    items: order.items,
    shopName: shop.name,
    canBeSent: checkout.canBeSent,
    sentHref: checkout.sentHref,
    onClearBasket: checkout.clearCart,
  };
  const isDelivery = values.deliveryMethod === "delivery";

  return (
    <StoreContainer className="pt-3 lg:pt-6 lg:pb-20">
      <Link href={back.href} className={backLinkStyles}>
        <ArrowLeft aria-hidden="true" className="size-4" />
        {buyNow === undefined ? "Back to cart" : back.label}
      </Link>
      <h1 className={`${pageHeadingStyles} mt-1`}>Checkout</h1>

      {/* noValidate: the page shows its own messages, not the browser's. */}
      <form noValidate onSubmit={checkout.submit}>
        <div role="radiogroup" aria-label="Delivery or pickup" className={switchStyles}>
          {deliveryMethods.map(({ value, name, Icon }) => (
            <label key={value} className={switchHalfStyles}>
              <input
                type="radio"
                name="deliveryMethod"
                value={value}
                checked={values.deliveryMethod === value}
                onChange={() => change("deliveryMethod", value)}
                className="sr-only"
              />
              <Icon aria-hidden="true" className="size-5.5 shrink-0" />
              {name}
            </label>
          ))}
        </div>

        <div className={layoutStyles}>
          <div className={formStyles}>
            {isDelivery && (
              <CheckoutPart id="checkout-address" title="Where to deliver" Icon={MapPin}>
                <div className={fieldsStyles}>
                  <CheckoutAddressFields {...fields} />
                </div>
              </CheckoutPart>
            )}
            {!isDelivery && (
              <CheckoutPart id="checkout-pickup" title="Where to collect" Icon={MapPin}>
                <p className="text-base leading-7 text-foreground/85">
                  <strong className="block font-semibold text-foreground">
                    {shop.name}, {shop.location}
                  </strong>
                  The exact place and time are agreed on WhatsApp.
                </p>
              </CheckoutPart>
            )}

            <CheckoutPart id="checkout-contact" title="Your details" Icon={UserRound}>
              <div className={fieldsStyles}>
                <CheckoutContactFields {...fields} hasShortPhoneExample />
              </div>
            </CheckoutPart>

            <CheckoutPart id="checkout-runs-out" title="If an item runs out" Icon={PackageSearch}>
              <div role="radiogroup" aria-labelledby="checkout-runs-out" className="grid gap-2.5 sm:grid-cols-3">
                {runsOutChoices.map(({ value, name, Icon }) => (
                  <label key={value} className={runsOutStyles}>
                    <input
                      type="radio"
                      name="ifRunsOut"
                      value={value}
                      checked={values.ifRunsOut === value}
                      onChange={() => change("ifRunsOut", value)}
                      className="sr-only"
                    />
                    <Icon aria-hidden="true" className="size-5.5 shrink-0 text-store-primary" />
                    {name}
                  </label>
                ))}
              </div>
            </CheckoutPart>

            <CheckoutPart id="checkout-note" title="A note for the shop" Icon={NotebookPen}>
              <Textarea
                label={
                  <>
                    Anything they should know{" "}
                    <span className="font-normal text-muted-foreground">(optional)</span>
                  </>
                }
                name="notes"
                placeholder="e.g. Please call me when you are on the way."
                value={values.notes}
                onChange={(event) => change("notes", event.target.value)}
                className="[&_textarea]:min-h-20 [&_textarea]:scroll-mb-32"
              />
            </CheckoutPart>
          </div>

          <FreshCheckoutBasket
            headingRef={basketHeading}
            order={order}
            productOptions={productOptions}
            isDelivery={isDelivery}
            canBeChanged={buyNow === undefined}
            onRemoved={handleRemoved}
            className={basketPlaceStyles}
          >
            <FreshSendOrder {...sending} place="basket" />
          </FreshCheckoutBasket>
        </div>

        <div className={bottomBarStyles}>
          <FreshSendOrder {...sending} place="bar" />
        </div>
      </form>

      {/* Always on the page, so screen readers read each new message. */}
      <p role="status" className="sr-only">
        {removedItem !== "" && `Removed ${removedItem} from your basket.`}
      </p>
    </StoreContainer>
  );
}

type CheckoutPartProps = {
  id: string;
  title: string;
  Icon: LucideIcon;
  children: ReactNode;
};

function CheckoutPart({ id, title, Icon, children }: CheckoutPartProps) {
  return (
    <section aria-labelledby={id} className={partStyles}>
      <h2 className={partHeadingStyles}>
        <Icon aria-hidden="true" className="size-5.5 shrink-0 text-store-accent" />
        <span id={id}>{title}</span>
      </h2>
      {children}
    </section>
  );
}

/** Nothing to order. When the shopper emptied the basket here, the keyboard
    moves to the heading, because the button it was on is gone. */
function EmptyBasket({ shop, takesFocus }: { shop: CartShop; takesFocus: boolean }) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (takesFocus) {
      heading.current?.focus();
    }
  }, [takesFocus]);

  return (
    <StoreContainer className="py-16 lg:py-24">
      <h1 ref={heading} tabIndex={-1} className={`${pageHeadingStyles} focus:outline-none`}>
        Your basket is empty
      </h1>
      <p className="mt-3 max-w-[34rem] text-base leading-7 text-foreground/85">
        Add something first, then come back here to order it.
      </p>
      <Link
        href={`${shop.href}/shop`}
        className="mt-6 inline-flex min-h-12 items-center rounded-xl bg-store-primary px-6 font-bold text-surface hover:bg-store-primary-hover"
      >
        Go to the shop
      </Link>
    </StoreContainer>
  );
}
