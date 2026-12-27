"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "@/app/_components/WhatsAppIcon";
import {
  CheckoutAddressFields,
  CheckoutContactFields,
} from "@/components/checkout/CheckoutFields";
import { deliveryChoices } from "@/components/checkout/DeliveryMethodPicker";
import { useCheckout, type StoreCheckoutProps } from "@/components/checkout/useCheckout";
import { FragranceCheckoutOrder } from "@/components/store-website/fragrance/FragranceCheckoutOrder";
import {
  fragranceArrowStyles,
  fragranceButtonStyles,
  fragrancePageHeadingStyles,
  fragranceTextLinkStyles,
} from "@/components/store-website/fragrance/fragranceStyles";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { Spinner } from "@/components/ui/Spinner";
import { Textarea } from "@/components/ui/Textarea";
import { cartSubtotal } from "@/lib/cart";
import { checkoutOrderUrl, type CheckoutValues } from "@/lib/checkout";
import { formatCedis } from "@/lib/format-price";
import { keepOrderRequest, orderReferenceFor } from "@/lib/order-request-store";
import { storeOrderHref } from "@/lib/store-website";
import type { ShopOrder } from "@/lib/types";

// A Fragrance store's checkout, e.g. /scentatelier/checkout: the page is split
// in two, the order on the store's dark colour on the left and the form on
// ivory on the right, with the send button at the form's end. On phones the
// order folds into one row above the form.
//
// Sending checks the details, opens WhatsApp with the whole order written out,
// then shows the order's own page (FragranceOrder).
//
// Client Component: it reads the saved bag and keeps what is typed.

// ── Styles ───────────────────────────────────────────────────

const splitStyles = "lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]";
// Both sides line up with the header's edges (StoreContainer, 1320px wide).
const formSideStyles =
  "mx-auto w-full max-w-172 px-4 pt-5 pb-14 sm:px-5 lg:mx-0 lg:max-w-184 lg:px-14 lg:pt-10 " +
  "lg:pb-20 xl:px-20";

const partStyles = "mt-9 lg:mt-11";
const partHeadingStyles =
  "mb-4 font-heading text-[1.375rem] leading-tight font-medium text-foreground lg:mb-5 lg:text-2xl";
const fieldsStyles = "grid grid-cols-1 items-start gap-5 sm:grid-cols-2 [&_label]:text-sm";

// The chosen way is filled with the store's dark colour.
const methodStyles =
  "group flex min-h-32 cursor-pointer flex-col justify-between gap-4 rounded-control border " +
  "border-store-primary/25 bg-surface p-4 transition-colors duration-150 " +
  "hover:border-store-primary has-checked:border-store-primary has-checked:bg-store-primary " +
  "has-checked:text-surface has-focus-visible:outline-2 has-focus-visible:outline-offset-2 " +
  "has-focus-visible:outline-store-accent sm:p-5";
const radioStyles =
  "grid size-5 shrink-0 appearance-none place-items-center rounded-full border-[1.5px] " +
  "border-input before:size-2.5 before:rounded-full checked:border-surface " +
  "checked:before:bg-surface focus-visible:outline-none";

const endStyles = "mt-10 border-t border-store-primary/20 pt-6 lg:mt-12";
const noteStyles = "mt-4 text-[15px] leading-6 text-foreground/80";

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

  return (
    <div className={splitStyles}>
      <FragranceCheckoutOrder
        order={order}
        productOptions={productOptions}
        deliveryMethod={values.deliveryMethod}
      />

      {/* noValidate: the page shows its own messages, not the browser's. */}
      <form noValidate onSubmit={checkout.submit} className={formSideStyles}>
        <Link href={back.href} className={`${fragranceTextLinkStyles} text-store-accent`}>
          <ArrowLeft aria-hidden="true" className="size-4" />
          {back.label}
        </Link>
        <h1 className={`${fragrancePageHeadingStyles} mt-2`}>Checkout</h1>

        <CheckoutPart id="checkout-contact" title="Your details">
          <div className={fieldsStyles}>
            <CheckoutContactFields {...fields} hasShortPhoneExample />
          </div>
        </CheckoutPart>

        <CheckoutPart id="checkout-method" title="Delivery or pickup">
          <div
            role="radiogroup"
            aria-labelledby="checkout-method"
            className="grid grid-cols-2 gap-3 sm:gap-4"
          >
            {deliveryChoices.map(({ method, name, explanation, Icon }) => (
              <label key={method} className={methodStyles}>
                <span className="flex items-start justify-between">
                  <Icon aria-hidden="true" strokeWidth={1.4} className="size-7" />
                  <input
                    type="radio"
                    name="deliveryMethod"
                    value={method}
                    checked={values.deliveryMethod === method}
                    onChange={() => change("deliveryMethod", method)}
                    className={radioStyles}
                  />
                </span>
                <span>
                  <span className="block text-base leading-6 font-semibold">{name}</span>
                  <span className="block text-sm leading-5 opacity-80">{explanation}</span>
                </span>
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

        <CheckoutPart id="checkout-notes" title="Anything else?">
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
            className="[&_label]:text-sm [&_textarea]:min-h-20"
          />
        </CheckoutPart>

        <div className={endStyles}>
          <p className="flex items-baseline justify-between gap-4 text-xl font-semibold">
            <span className="font-heading">Items total</span>
            <span className="tabular-nums">{formatCedis(cartSubtotal(order.items))}</span>
          </p>

          {checkout.canBeSent ? (
            <>
              <button
                type="submit"
                className={`${fragranceButtonStyles} mt-5 min-h-14! w-full text-base!`}
              >
                <WhatsAppIcon className="size-5.5 shrink-0" />
                Send order via WhatsApp
              </button>
              <p className={noteStyles}>
                WhatsApp opens with your order written out. Nothing is paid here: {shop.name}{" "}
                replies with the delivery fee and how to pay.
              </p>
            </>
          ) : (
            <p className={noteStyles}>
              {shop.name} hasn&apos;t added a WhatsApp number yet, so this order can&apos;t be sent.
            </p>
          )}
        </div>
      </form>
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
