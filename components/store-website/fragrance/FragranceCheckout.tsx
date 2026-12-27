"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  CheckoutAddressFields,
  CheckoutContactFields,
} from "@/components/checkout/CheckoutFields";
import { deliveryChoices } from "@/components/checkout/DeliveryMethodPicker";
import { useCheckout, type StoreCheckoutProps } from "@/components/checkout/useCheckout";
import { FragranceCheckoutSummary } from "@/components/store-website/fragrance/FragranceCheckoutSummary";
import {
  fragranceArrowStyles,
  fragranceButtonStyles,
  fragranceCardHeadingStyles,
  fragranceCardStyles,
  fragranceFieldStyles,
  fragrancePageHeadingStyles,
  fragranceTextLinkStyles,
} from "@/components/store-website/fragrance/fragranceStyles";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { Spinner } from "@/components/ui/Spinner";
import { Textarea } from "@/components/ui/Textarea";
import { checkoutOrderUrl, type CheckoutValues } from "@/lib/checkout";
import { keepOrderRequest, orderReferenceFor } from "@/lib/order-request-store";
import { storeOrderHref } from "@/lib/store-website";
import type { ShopOrder } from "@/lib/types";

// A Fragrance store's checkout, e.g. /scentatelier/checkout (17.50, from the
// owner's design): white cards on ivory with the details on the left, and the
// order with its button on the right, in view while the page moves. On phones
// the order comes after the details, at the button.
//
// Sending checks the details, opens WhatsApp with the whole order written out,
// then shows the order's own page (FragranceOrder).
//
// Client Component: it reads the saved bag and keeps what is typed.

// ── Styles ───────────────────────────────────────────────────

const pageStyles = "pt-6 pb-12 lg:pt-8 lg:pb-16";
const columnsStyles =
  "mt-6 grid gap-4 lg:mt-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-start lg:gap-7";
const fieldsStyles = "grid grid-cols-1 items-start gap-x-6 gap-y-5 sm:grid-cols-2";

// One way to receive the order: the icon, its words, and the round button in
// the corner. The chosen one has a bronze edge on a pale fill.
const methodStyles =
  "flex min-h-19 cursor-pointer items-center gap-4 rounded-md border border-input/70 bg-surface " +
  "px-4 py-3.5 transition-colors duration-150 hover:border-store-primary " +
  "has-checked:border-store-action has-checked:bg-store-page has-checked:ring-1 " +
  "has-checked:ring-store-action has-focus-visible:outline-2 has-focus-visible:outline-offset-2 " +
  "has-focus-visible:outline-store-action lg:max-xl:gap-3 lg:max-xl:px-3.5 xl:px-5";
const radioStyles =
  "ml-auto grid size-5.5 shrink-0 appearance-none place-items-center self-start rounded-full " +
  "border-[1.5px] border-input bg-surface before:size-2.5 before:rounded-full " +
  "checked:border-store-action checked:before:bg-store-action focus-visible:outline-none";

export function FragranceCheckout({ shop, productOptions, buyNow, back }: StoreCheckoutProps) {
  const router = useRouter();
  const checkout = useCheckout({ shops: [shop], buyNow, onSend: sendOrder });
  const { values, errors, change } = checkout;
  const [order] = checkout.orders;
  const fields = { values, errors, change };

  function sendOrder(orders: ShopOrder[], customer: CheckoutValues) {
    const [sentOrder] = orders;
    if (sentOrder === undefined) {
      return;
    }
    const reference = orderReferenceFor(sentOrder, customer);
    window.open(checkoutOrderUrl(orders, customer, reference), "_blank", "noopener,noreferrer");
    keepOrderRequest({
      reference,
      sentAt: new Date().toISOString(),
      order: sentOrder,
      customer,
      isFromBag: buyNow === undefined,
    });
    router.push(storeOrderHref(shop));
  }

  if (!checkout.isReady) {
    return (
      <StoreContainer className="flex justify-center py-32">
        <Spinner label="Loading your order" />
      </StoreContainer>
    );
  }

  if (order === undefined) {
    return (
      <StoreContainer className="py-16 lg:py-24">
        <h1 className={fragrancePageHeadingStyles}>Your shopping bag is empty</h1>
        <p className="mt-3 max-w-[34rem] text-lg leading-8 text-foreground/85">
          Add something to your bag first, then come back here to order it.
        </p>
        <Link href={`${shop.href}/shop`} className={`${fragranceButtonStyles} mt-7`}>
          Go to the shop
          <ArrowRight aria-hidden="true" className={fragranceArrowStyles} />
        </Link>
      </StoreContainer>
    );
  }

  const isDelivery = values.deliveryMethod === "delivery";

  return (
    <StoreContainer className={pageStyles}>
      <Link href={back.href} className={`${fragranceTextLinkStyles} text-store-accent`}>
        <ArrowLeft aria-hidden="true" className="size-4" />
        {back.label}
      </Link>
      <h1 className={fragrancePageHeadingStyles}>Checkout</h1>

      {/* noValidate: the page shows its own messages, not the browser's. */}
      <form
        noValidate
        onSubmit={checkout.submit}
        className={`${columnsStyles} ${fragranceFieldStyles}`}
      >
        <div className="grid min-w-0 gap-4 lg:gap-5">
          <CheckoutPart id="checkout-contact" title="Contact information">
            <div className={fieldsStyles}>
              <CheckoutContactFields {...fields} hasShortPhoneExample />
            </div>
          </CheckoutPart>

          <CheckoutPart id="checkout-method" title="Delivery method">
            <div
              role="radiogroup"
              aria-labelledby="checkout-method"
              className="grid gap-3 sm:grid-cols-2 sm:gap-6 lg:max-xl:gap-3"
            >
              {deliveryChoices.map(({ method, name, explanation, Icon }) => (
                <label key={method} className={methodStyles}>
                  <Icon aria-hidden="true" strokeWidth={1.4} className="size-8 shrink-0" />
                  <span className="min-w-0">
                    <span className="block text-base leading-6 font-semibold">{name}</span>
                    <span className="block text-sm leading-5 font-normal text-foreground/80">
                      {explanation}
                    </span>
                  </span>
                  <input
                    type="radio"
                    name="deliveryMethod"
                    value={method}
                    checked={values.deliveryMethod === method}
                    onChange={() => change("deliveryMethod", method)}
                    className={radioStyles}
                  />
                </label>
              ))}
            </div>
          </CheckoutPart>

          <CheckoutPart
            id="checkout-place"
            title={isDelivery ? "Delivery address" : "Where to collect"}
          >
            {isDelivery ? (
              <div className={`${fieldsStyles} [&_textarea]:min-h-18!`}>
                <CheckoutAddressFields {...fields} />
              </div>
            ) : (
              <p className="text-base leading-7 text-foreground/85">
                <strong className="block font-semibold text-foreground">
                  {shop.name}, {shop.location}
                </strong>
                The exact place and time are agreed on WhatsApp.
              </p>
            )}
            <Textarea
              label={
                <>
                  Order notes <span className="font-normal text-muted-foreground">(optional)</span>
                </>
              }
              name="notes"
              placeholder="e.g. It's a gift, please leave the price out."
              value={values.notes}
              onChange={(event) => change("notes", event.target.value)}
              className="mt-5 [&_textarea]:min-h-18"
            />
          </CheckoutPart>
        </div>

        <FragranceCheckoutSummary
          order={order}
          productOptions={productOptions}
          deliveryMethod={values.deliveryMethod}
          canBeSent={checkout.canBeSent}
        />
      </form>
    </StoreContainer>
  );
}

type CheckoutPartProps = {
  id: string;
  title: string;
  children: ReactNode;
};

function CheckoutPart({ id, title, children }: CheckoutPartProps) {
  return (
    <section aria-labelledby={id} className={fragranceCardStyles}>
      <h2 id={id} className={`${fragranceCardHeadingStyles} mb-4 lg:mb-5`}>
        {title}
      </h2>
      {children}
    </section>
  );
}
