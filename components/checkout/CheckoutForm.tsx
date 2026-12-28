"use client";

// The marketplace's checkout (17.26), redesigned in 17.47 to the owner's
// reference. On the left:
//
//   Delivery details   filled in once, then folded to a few lines with "Change"
//   Your order         one group per vendor (17.28: all sent in one go)
//   Payment method     arranged with the vendor, never paid here
//
// and the order summary on the right, with the button that opens WhatsApp and
// then the order's own page (18.4).
//
// What it does is in useCheckout, which a store's own checkout shares (17.35).
//
// Client Component: it reads the saved bag and keeps what is typed.

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { CheckoutSection } from "@/components/checkout/CheckoutSection";
import {
  CheckoutDeliveryForm,
  CheckoutDeliverySummary,
} from "@/components/checkout/CheckoutDeliveryDetails";
import { CheckoutSummary } from "@/components/checkout/CheckoutSummary";
import { CheckoutVendorOrders } from "@/components/checkout/CheckoutVendorOrders";
import { useCheckout } from "@/components/checkout/useCheckout";
import { EmptyMarketplaceCart } from "@/components/marketplace/MarketplaceCartParts";
import { Spinner } from "@/components/ui/Spinner";
import { checkCheckout, hasErrors, type OptionsByProduct } from "@/lib/checkout";
import { marketplacePageHref, orderPageHref } from "@/lib/marketplace";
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
  "flex flex-col gap-8 lg:grid lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start lg:gap-x-12 " +
  "xl:grid-cols-[minmax(0,1fr)_22rem] xl:gap-x-16";

// Boxes and links stop above the bar at the bottom of small screens when the
// keyboard moves to them.
const detailsStyles =
  "min-w-0 space-y-7 max-lg:[&_:is(a,button,input,select,textarea)]:scroll-mb-32";

// Under the details on wide screens, and after the summary on small ones.
const goBackPosition = "self-start max-lg:order-1 lg:col-start-1 lg:row-start-2 lg:-mt-3";

const textLinkStyles =
  "inline-flex min-h-11 items-center rounded-xs text-[15px] font-semibold text-forest " +
  "hover:underline hover:underline-offset-4";

export function CheckoutForm({ shops, productOptions, buyNow, changeOrder }: CheckoutFormProps) {
  const checkout = useCheckout({ shops, productOptions, orderPageHref, buyNow });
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
  }

  if (!checkout.isReady) {
    return (
      <div className="flex justify-center py-24">
        <Spinner label="Loading your order" />
      </div>
    );
  }

  if (orders.length === 0) {
    return <EmptyMarketplaceCart />;
  }

  return (
    // noValidate: the page shows its own messages, not the browser's.
    <form noValidate onSubmit={submit} className={layoutStyles}>
      <div className={detailsStyles}>
        <CheckoutSection
          id="delivery-title"
          title="Delivery details"
          titleRef={deliveryTitle}
          action={
            !isFillingIn && (
              <button
                type="button"
                aria-label="Change delivery details"
                onClick={() => showDeliveryForm(true)}
                className={textLinkStyles}
              >
                Change
              </button>
            )
          }
        >
          {isFillingIn && (
            <CheckoutDeliveryForm checkout={checkout} continueButtonId={continueButtonId} />
          )}
          {!isFillingIn && <CheckoutDeliverySummary orders={orders} values={values} />}
        </CheckoutSection>

        <CheckoutSection
          id="orders-title"
          title={orders.length === 1 ? "Your order" : "Your orders"}
          action={<Link href={changeOrder.href} className={textLinkStyles}>{changeOrder.label}</Link>}
        >
          <CheckoutVendorOrders
            orders={orders}
            productOptions={productOptions}
            deliveryMethod={values.deliveryMethod}
          />
        </CheckoutSection>

        <CheckoutSection id="payment-title" title="Payment method">
          <PaymentMethod shops={orders.map(({ shop }) => shop)} />
        </CheckoutSection>
      </div>

      <CheckoutSummary
        orders={orders}
        deliveryMethod={values.deliveryMethod}
        canBeSent={checkout.canBeSent}
      />

      <Link href={marketplacePageHref} className={`${textLinkStyles} ${goBackPosition}`}>
        Go back and continue shopping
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
    <div className="text-[15px] leading-6">
      <p className="font-medium">
        Arranged with {onlyShop === undefined ? "each vendor" : "the vendor"} on WhatsApp
      </p>
      <p className="mt-0.5 text-muted-foreground">
        Nothing is paid here. {onlyShop?.name ?? "Each vendor"} confirms your order first, then tells you
        how to pay.
      </p>
      {contactHref !== undefined && (
        <a href={contactHref} target="_blank" rel="noreferrer" className={textLinkStyles}>
          Ask {onlyShop?.name} a question
        </a>
      )}
    </div>
  );
}
