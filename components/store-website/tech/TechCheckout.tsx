"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, MapPin } from "lucide-react";
import { WhatsAppIcon } from "@/app/_components/WhatsAppIcon";
import {
  CheckoutAddressFields,
  CheckoutContactFields,
} from "@/components/checkout/CheckoutFields";
import { deliveryChoices } from "@/components/checkout/DeliveryMethodPicker";
import { useCheckout, type StoreCheckoutProps } from "@/components/checkout/useCheckout";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { TechCheckoutOrder } from "@/components/store-website/tech/TechCheckoutOrder";
import { TechCheckoutStep } from "@/components/store-website/tech/TechCheckoutStep";
import { TechConfirmChoices } from "@/components/store-website/tech/TechConfirmChoices";
import { Spinner } from "@/components/ui/Spinner";
import { cartSubtotal } from "@/lib/cart";
import {
  checkCheckout,
  confirmChoicesFor,
  hasErrors,
  type CheckoutErrors,
  type CheckoutValues,
} from "@/lib/checkout";
import { focusFirstFieldWithError } from "@/lib/form-focus";
import { formatCedis } from "@/lib/format-price";
import { formatWhatsAppNumber } from "@/lib/onboarding";
import type { CartShop } from "@/lib/types";

// A Tech store's checkout, e.g. /kojosgadgets/checkout (17.46), one step at a
// time:
//
//   1  Delivery        delivery or pickup, and the address
//   2  Your details    name and WhatsApp number
//   3  Check and send  questions for the shop, then the order goes to WhatsApp
//
// "Continue" checks the open step and goes to the next one that isn't filled
// in. A finished step folds to one line and can be opened again. The order
// stands beside the steps from 1024px, and above them on smaller screens.
//
// Client Component: it reads the saved cart and keeps what is typed.

type StepId = "delivery" | "details" | "send";

const stepIds: StepId[] = ["delivery", "details", "send"];

/** Each step's own mistakes, in the order of its boxes. */
function errorsOfStep(step: StepId, errors: CheckoutErrors): CheckoutErrors {
  if (step === "delivery") {
    const { region, city, streetAddress, gpsAddress } = errors;
    return { region, city, streetAddress, gpsAddress };
  }
  if (step === "details") {
    const { fullName, whatsAppNumber } = errors;
    return { fullName, whatsAppNumber };
  }
  return {};
}

function deliverySummary(values: CheckoutValues, shop: CartShop): string {
  if (values.deliveryMethod === "pickup") {
    return `Pickup from ${shop.name}, ${shop.location}`;
  }
  return `${values.streetAddress.trim()}, ${values.city.trim()}`;
}

// ── Styles ───────────────────────────────────────────────────

const pageHeadingStyles =
  "font-heading text-[1.75rem] leading-tight font-extrabold tracking-[-0.02em] text-foreground lg:text-4xl";
const backLinkStyles =
  "inline-flex min-h-11 items-center gap-2 rounded-control text-[15px] font-semibold text-store-action hover:underline";

const layoutStyles =
  "mt-5 flex flex-col gap-4 lg:mt-7 lg:grid lg:grid-cols-[minmax(0,1fr)_25rem] lg:items-start lg:gap-8 " +
  "xl:grid-cols-[minmax(0,1fr)_27rem]";
const orderPlaceStyles = "max-lg:order-first lg:sticky lg:top-6";

const fieldsStyles = "grid grid-cols-1 items-start gap-5 sm:grid-cols-2 [&_label]:text-sm";

const methodStyles =
  "flex min-h-18 cursor-pointer items-center gap-3.5 rounded-control border border-input px-4 py-3 " +
  "transition-colors duration-150 hover:border-store-action " +
  "has-checked:border-store-action has-checked:bg-store-action-soft has-checked:ring-1 has-checked:ring-store-action " +
  "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-store-action";

const buttonStyles =
  "inline-flex min-h-13 w-full items-center justify-center gap-2.5 rounded-control bg-store-action px-7 " +
  "text-base font-bold text-surface transition-colors duration-150 hover:bg-store-action-hover sm:w-auto";
const textLinkStyles = "font-bold text-store-action underline underline-offset-4";

export function TechCheckout({
  shop,
  productOptions,
  electronics,
  buyNow,
  back,
}: StoreCheckoutProps) {
  const checkout = useCheckout({ shops: [shop], buyNow });
  const { values, change, sentHref } = checkout;
  const [order] = checkout.orders;

  const [openStep, setOpenStep] = useState<StepId>("delivery");
  // Mistakes show once the shopper has tried to leave the open step.
  const [triedToContinue, setTriedToContinue] = useState(false);
  const [hasMoved, setHasMoved] = useState(false);

  const errors = checkCheckout(values);
  const openErrors = errorsOfStep(openStep, errors);
  const fields = { values, change, errors: triedToContinue ? openErrors : {} };

  function isFinished(step: StepId): boolean {
    return step !== "send" && !hasErrors(errorsOfStep(step, errors));
  }

  function open(step: StepId) {
    setHasMoved(true);
    setTriedToContinue(false);
    setOpenStep(step);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    if (openStep === "send") {
      checkout.submit(event);
      return;
    }
    event.preventDefault();
    if (hasErrors(openErrors)) {
      setTriedToContinue(true);
      focusFirstFieldWithError(event.currentTarget, openErrors);
      return;
    }
    open(stepIds.find((step) => !isFinished(step)) ?? "send");
  }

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

  function stepProps(step: StepId) {
    return {
      number: stepIds.indexOf(step) + 1,
      total: stepIds.length,
      isOpen: step === openStep,
      isFinished: isFinished(step),
      onOpen: () => open(step),
      takesFocus: hasMoved,
    };
  }

  const isDelivery = values.deliveryMethod === "delivery";
  const hasElectronics = order.items.some(({ productSlug }) => electronics.includes(productSlug));

  return (
    <StoreContainer className="pt-3 pb-14 lg:pt-6 lg:pb-20">
      <Link href={back.href} className={backLinkStyles}>
        <ArrowLeft aria-hidden="true" className="size-4" />
        {buyNow === undefined ? "Back to cart" : back.label}
      </Link>
      <h1 className={`${pageHeadingStyles} mt-1`}>Checkout</h1>

      <div className={layoutStyles}>
        {/* noValidate: the page shows its own messages, not the browser's. */}
        <form noValidate onSubmit={submit} className="min-w-0">
          <ol role="list" className="flex flex-col gap-3 lg:gap-4">
            <TechCheckoutStep
              {...stepProps("delivery")}
              title="Delivery"
              summary={deliverySummary(values, shop)}
            >
              <div role="radiogroup" aria-label="Delivery or pickup" className="grid gap-3 sm:grid-cols-2">
                {deliveryChoices.map(({ method, name, explanation, Icon }) => (
                  <label key={method} className={methodStyles}>
                    <input
                      type="radio"
                      name="deliveryMethod"
                      value={method}
                      checked={values.deliveryMethod === method}
                      onChange={() => change("deliveryMethod", method)}
                      className="sr-only"
                    />
                    <Icon aria-hidden="true" className="size-6 shrink-0 text-store-action" />
                    <span className="min-w-0">
                      <span className="block text-[15px] leading-5 font-bold text-foreground">{name}</span>
                      <span className="block text-sm leading-5 text-muted-foreground">{explanation}</span>
                    </span>
                  </label>
                ))}
              </div>

              {isDelivery && (
                <div className={`${fieldsStyles} mt-6`}>
                  <CheckoutAddressFields {...fields} />
                </div>
              )}
              {!isDelivery && (
                <p className="mt-5 flex gap-3 text-[15px] leading-6 text-foreground/85">
                  <MapPin aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-store-action" />
                  <span>
                    <strong className="block font-semibold text-foreground">
                      {shop.name}, {shop.location}
                    </strong>
                    The exact place and time are agreed on WhatsApp.
                  </span>
                </p>
              )}
              <ContinueButton />
            </TechCheckoutStep>

            <TechCheckoutStep
              {...stepProps("details")}
              title="Your details"
              summary={`${values.fullName.trim()}, ${formatWhatsAppNumber(values.dialCode, values.whatsAppNumber)}`}
            >
              <div className={fieldsStyles}>
                <CheckoutContactFields {...fields} hasShortPhoneExample />
              </div>
              <ContinueButton />
            </TechCheckoutStep>

            <TechCheckoutStep {...stepProps("send")} title="Check and send">
              <TechConfirmChoices
                choices={confirmChoicesFor(hasElectronics)}
                values={values}
                change={change}
              />

              {/* On small screens the order may be folded away above. */}
              <p className="mt-6 flex items-baseline justify-between gap-4 border-t border-border pt-4 font-heading text-lg font-extrabold lg:hidden">
                Items total
                <span className="tabular-nums">{formatCedis(cartSubtotal(order.items))}</span>
              </p>

              {/* Always there, so screen readers read the words when they
                  appear. */}
              <div role="status">
                {sentHref !== undefined && (
                  <div className="mt-5 rounded-control bg-store-action-soft p-4 text-[15px] leading-6 text-foreground">
                    <p>
                      <strong className="font-bold">Your order is written out in WhatsApp.</strong> Press
                      send there, and {shop.name} will reply to confirm it. Nothing opened?{" "}
                      <a href={sentHref} target="_blank" rel="noreferrer" className={textLinkStyles}>
                        Open WhatsApp
                      </a>
                    </p>
                    {checkout.clearCart !== undefined && (
                      <p className="mt-2">
                        Already sent it?{" "}
                        <button type="button" onClick={checkout.clearCart} className={textLinkStyles}>
                          Clear your cart
                        </button>
                      </p>
                    )}
                  </div>
                )}
              </div>

              {checkout.canBeSent && (
                <button type="submit" className={`${buttonStyles} mt-5`}>
                  <WhatsAppIcon className="size-5.5 shrink-0" />
                  Send order via WhatsApp
                </button>
              )}
              {!checkout.canBeSent && (
                <p className="mt-5 text-[15px] leading-6">
                  {shop.name} hasn&apos;t added a WhatsApp number yet, so this order can&apos;t be sent.
                </p>
              )}
            </TechCheckoutStep>
          </ol>
        </form>

        <TechCheckoutOrder
          order={order}
          productOptions={productOptions}
          isDelivery={isDelivery}
          cartHref={buyNow === undefined ? back.href : undefined}
          className={orderPlaceStyles}
        />
      </div>
    </StoreContainer>
  );
}

function ContinueButton() {
  return (
    <button type="submit" className={`${buttonStyles} mt-6`}>
      Continue
      <ArrowRight aria-hidden="true" className="size-4.5" />
    </button>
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
      <h1 ref={heading} tabIndex={-1} className={`${pageHeadingStyles} focus:outline-none`}>
        Your cart is empty
      </h1>
      <p className="mt-3 max-w-[34rem] text-base leading-7 text-foreground/85">
        Add something first, then come back here to order it.
      </p>
      <Link href={`${shop.href}/shop`} className={`${buttonStyles} mt-6`}>
        Go to the shop
      </Link>
    </StoreContainer>
  );
}
