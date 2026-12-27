"use client";

// The marketplace's checkout (17.26), redesigned in 17.47 to the owner's
// reference. On the left:
//
//   Delivery details   filled in once, then folded to a few lines with "Change"
//   Your order         one box per vendor (17.28: all sent in one go)
//   Payment method     arranged with the vendor, never paid here
//
// and the order summary on the right, with the button that opens WhatsApp.
//
// What it does is in useCheckout, which a store's own checkout shares (17.35).
//
// Client Component: it reads the saved bag and keeps what is typed.

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, MessageCircle, ShoppingBag } from "lucide-react";
import { CheckoutCard } from "@/components/checkout/CheckoutCard";
import {
  CheckoutDeliveryForm,
  CheckoutDeliverySummary,
} from "@/components/checkout/CheckoutDeliveryDetails";
import { CheckoutSummary } from "@/components/checkout/CheckoutSummary";
import { CheckoutVendorOrders } from "@/components/checkout/CheckoutVendorOrders";
import { useCheckout } from "@/components/checkout/useCheckout";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { EmptyState } from "@/components/ui/EmptyState";
import { Spinner } from "@/components/ui/Spinner";
import { checkCheckout, hasErrors, type OptionsByProduct } from "@/lib/checkout";
import { marketplacePageHref } from "@/lib/marketplace";
import { storeGreetingMessage } from "@/lib/storefront";
import type { CartItem, CartShop } from "@/lib/types";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

type CheckoutFormProps = {
  /** The shops that can be ordered from: every shop, or for "Buy now" the
      one that sells the product. */
  shops: CartShop[];
  /** What the products' options are called. */
  productOptions: OptionsByProduct;
  /** "Buy now": order only this. Left out, everything in the bag is
      ordered. */
  buyNow?: CartItem;
  /** Where to change what is ordered: the cart, or the product. */
  changeOrder: { label: string; href: string };
};

const continueButtonId = "checkout-continue";

// ── Styles ───────────────────────────────────────────────────

// One column on phones and tablets, the summary last. From 1024px the summary
// is beside the details and stays in view while they scroll.
const layoutStyles =
  "flex flex-col gap-4 lg:grid lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start lg:gap-6 " +
  "xl:grid-cols-[minmax(0,1fr)_22rem]";

// Boxes and links stop above the bar at the bottom of small screens when the
// keyboard moves to them.
const detailsStyles =
  "min-w-0 space-y-4 max-lg:[&_:is(a,button,input,select,textarea)]:scroll-mb-32";

// Under the details on wide screens, and after the summary on small ones.
const goBackPosition = "self-start max-lg:order-1 lg:col-start-1 lg:row-start-2 lg:-mt-2";

const changeButtonStyles =
  "-mr-2 inline-flex min-h-11 items-center gap-1 rounded-sm px-2 text-[15px] font-bold text-forest hover:underline";
const textLinkStyles =
  "inline-flex min-h-11 items-center gap-1.5 rounded-sm text-[15px] font-bold text-forest hover:underline";

export function CheckoutForm({ shops, productOptions, buyNow, changeOrder }: CheckoutFormProps) {
  const checkout = useCheckout({ shops, buyNow });
  const { orders, values } = checkout;

  const [isFillingIn, setIsFillingIn] = useState(true);
  const deliveryTitle = useRef<HTMLHeadingElement>(null);

  /** Opens or folds the delivery details. The button that was pressed goes
      away, so the keyboard moves to the card's title. */
  function showDeliveryForm(isOpen: boolean) {
    setIsFillingIn(isOpen);
    deliveryTitle.current?.focus();
  }

  // The form has two buttons. "Continue" folds complete details; "Confirm
  // order" sends the order. Either one shows what is still missing.
  function submit(event: FormEvent<HTMLFormElement>) {
    const { submitter } = event.nativeEvent as SubmitEvent;
    const isComplete = !hasErrors(checkCheckout(values));

    if (isComplete && submitter?.id === continueButtonId) {
      event.preventDefault();
      showDeliveryForm(false);
      return;
    }
    checkout.submit(event);
    if (isComplete) {
      setIsFillingIn(false);
    }
  }

  if (!checkout.isReady) {
    return (
      <div className="flex justify-center py-24">
        <Spinner label="Loading your order" />
      </div>
    );
  }

  if (orders.length === 0) {
    return <NothingToOrder takesFocus={checkout.clearedHere} />;
  }

  return (
    // noValidate: the page shows its own messages, not the browser's.
    <form noValidate onSubmit={submit} className={layoutStyles}>
      <div className={detailsStyles}>
        <CheckoutCard
          id="delivery-title"
          title="Delivery details"
          titleRef={deliveryTitle}
          action={
            !isFillingIn && (
              <button
                type="button"
                aria-label="Change delivery details"
                onClick={() => showDeliveryForm(true)}
                className={changeButtonStyles}
              >
                Change <ChevronRight aria-hidden="true" className="size-4.5" />
              </button>
            )
          }
        >
          {isFillingIn && (
            <CheckoutDeliveryForm checkout={checkout} continueButtonId={continueButtonId} />
          )}
          {!isFillingIn && <CheckoutDeliverySummary orders={orders} values={values} />}
        </CheckoutCard>

        <CheckoutCard id="orders-title" title={orders.length === 1 ? "Your order" : "Your orders"}>
          <CheckoutVendorOrders
            orders={orders}
            productOptions={productOptions}
            deliveryMethod={values.deliveryMethod}
          />
          <p className="mt-4 -mb-2 text-center">
            <Link href={changeOrder.href} className={textLinkStyles}>{changeOrder.label}</Link>
          </p>
        </CheckoutCard>

        <CheckoutCard id="payment-title" title="Payment method">
          <PaymentMethod shops={orders.map(({ shop }) => shop)} />
        </CheckoutCard>
      </div>

      <CheckoutSummary
        orders={orders}
        deliveryMethod={values.deliveryMethod}
        canBeSent={checkout.canBeSent}
        sentHref={checkout.sentHref}
        onClearCart={checkout.clearCart}
      />

      <Link href={marketplacePageHref} className={`${textLinkStyles} ${goBackPosition}`}>
        <ChevronLeft aria-hidden="true" className="size-4.5" /> Go back and continue shopping
      </Link>
    </form>
  );
}

/** Dwadie takes no payment. A shop that is ordered from alone can be asked
    about it here. */
function PaymentMethod({ shops }: { shops: CartShop[] }) {
  const onlyShop = shops.length === 1 ? shops[0] : undefined;
  const contactHref =
    onlyShop && buildWhatsAppUrl(onlyShop.whatsAppNumber, storeGreetingMessage(onlyShop));

  return (
    <div className="flex items-start gap-3">
      <MessageCircle aria-hidden="true" strokeWidth={1.75} className="mt-0.5 size-7 shrink-0 text-forest" />
      <div>
        <p className="font-bold">
          Arranged with {onlyShop === undefined ? "each vendor" : "the vendor"} on WhatsApp
        </p>
        <p className="mt-0.5 text-[15px] leading-6 text-muted-foreground">
          Nothing is paid here. {onlyShop?.name ?? "Each vendor"} confirms your order first, then tells you
          how to pay.
        </p>
        {contactHref !== undefined && (
          <a href={contactHref} target="_blank" rel="noreferrer" className={`${textLinkStyles} -mb-2`}>
            Ask {onlyShop?.name} a question
          </a>
        )}
      </div>
    </div>
  );
}

/** The cart is empty. After "Clear cart" the keyboard moves here, because the
    button it was on is gone. */
function NothingToOrder({ takesFocus }: { takesFocus: boolean }) {
  const messageRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (takesFocus) {
      messageRef.current?.focus();
    }
  }, [takesFocus]);

  return (
    <div ref={messageRef} tabIndex={-1} className="py-6 focus:outline-none">
      <EmptyState
        icon={<ShoppingBag />}
        title="Your cart is empty"
        description="Add a product to your cart first, then come back to check out."
        action={<ButtonLink href={marketplacePageHref}>Browse the marketplace</ButtonLink>}
      />
    </div>
  );
}
