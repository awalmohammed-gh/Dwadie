"use client";

// The checkout's form (17.26): the shopper's details on the left, the order
// on the right. Sending checks the details, then opens WhatsApp with the
// whole order written out for the shopper to send. The order can be from one
// shop or several (17.28): it is filled in and sent once.
//
// What it does is in useCheckout, which a store's own checkout shares (17.35).
//
// Client Component: it reads the saved bag and keeps what is typed.

import { useEffect, useRef, type ReactNode } from "react";
import { MapPin, ShoppingBag } from "lucide-react";
import {
  CheckoutAddressFields,
  CheckoutContactFields,
} from "@/components/checkout/CheckoutFields";
import { CheckoutSummary } from "@/components/checkout/CheckoutSummary";
import { DeliveryMethodPicker } from "@/components/checkout/DeliveryMethodPicker";
import { useCheckout } from "@/components/checkout/useCheckout";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { EmptyState } from "@/components/ui/EmptyState";
import { Spinner } from "@/components/ui/Spinner";
import type { OptionsByProduct } from "@/lib/checkout";
import { marketplacePageHref } from "@/lib/marketplace";
import type { CartItem, CartShop, ShopOrder } from "@/lib/types";

type CheckoutFormProps = {
  /** The shops that can be ordered from: every shop, or for "Buy now" the
      one that sells the product. */
  shops: CartShop[];
  /** What the products' options are called. */
  productOptions: OptionsByProduct;
  /** "Buy now": order only this. Left out, everything in the bag is
      ordered. */
  buyNow?: CartItem;
};

// ── Styles ───────────────────────────────────────────────────

// One column on phones and tablets, the order last. From 1024px the order is
// beside the details and stays in view while they scroll.
const layoutStyles =
  "mt-6 grid grid-cols-1 gap-5 lg:mt-7 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-start lg:gap-7";
const summaryPosition = "lg:sticky lg:top-6";

const cardStyles = "rounded-2xl border border-border bg-surface p-5 sm:p-7";
const cardTitleStyles = "font-heading text-xl font-extrabold tracking-tight sm:text-[1.375rem]";

// Bolder labels and a green star, as on the owner's design. The boxes are
// the site's own (Input, Select, Textarea, FieldGroup).
const fieldLookStyles =
  "[&_label]:font-semibold [&_label>span[aria-hidden]]:text-[#1f7a3d]";

export function CheckoutForm({ shops, productOptions, buyNow }: CheckoutFormProps) {
  const checkout = useCheckout({ shops, buyNow });
  const { orders, values, change } = checkout;
  const fields = { values, errors: checkout.errors, change };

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
    <form noValidate onSubmit={checkout.submit} className={layoutStyles}>
      <div className={`min-w-0 space-y-5 ${fieldLookStyles}`}>
        <CheckoutCard id="contact-title" title="Contact information">
          <div className="space-y-5">
            <CheckoutContactFields {...fields} />
          </div>
        </CheckoutCard>

        <CheckoutCard id="delivery-method-title" title="Delivery method">
          <DeliveryMethodPicker
            value={values.deliveryMethod}
            onChange={(method) => change("deliveryMethod", method)}
          />
        </CheckoutCard>

        {values.deliveryMethod === "pickup" && (
          <CheckoutCard id="pickup-title" title="Pickup">
            <PickupPlaces orders={orders} />
          </CheckoutCard>
        )}

        {values.deliveryMethod === "delivery" && (
          <CheckoutCard id="address-title" title="Delivery address">
            <div className="grid gap-5 sm:grid-cols-2 sm:gap-x-6">
              <CheckoutAddressFields {...fields} />
            </div>
          </CheckoutCard>
        )}
      </div>

      <CheckoutSummary
        orders={orders}
        productOptions={productOptions}
        deliveryMethod={values.deliveryMethod}
        canBeSent={checkout.canBeSent}
        sentHref={checkout.sentHref}
        onClearCart={checkout.clearCart}
        className={summaryPosition}
      />
    </form>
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
    <div ref={messageRef} tabIndex={-1} className="focus:outline-none">
      <EmptyState
        icon={<ShoppingBag />}
        title="Your cart is empty"
        description="Add a product to your cart first, then come back to check out."
        action={<ButtonLink href={marketplacePageHref}>Browse the marketplace</ButtonLink>}
      />
    </div>
  );
}

/** Where the shopper collects the order: each shop has its own place. */
function PickupPlaces({ orders }: { orders: ShopOrder[] }) {
  const seller = orders.length === 1 ? "The seller" : "Each seller";
  return (
    <div className="flex items-start gap-3 text-[15px] leading-relaxed text-muted-foreground">
      <MapPin aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-forest" />
      <div>
        <ul role="list" className="font-bold text-foreground">
          {orders.map(({ shop }) => (
            <li key={shop.slug}>{shop.name}, {shop.location}</li>
          ))}
        </ul>
        <p className="mt-0.5">{seller} will tell you the exact place and time on WhatsApp.</p>
      </div>
    </div>
  );
}

type CheckoutCardProps = {
  id: string;
  title: string;
  children: ReactNode;
};

function CheckoutCard({ id, title, children }: CheckoutCardProps) {
  return (
    <section aria-labelledby={id} className={cardStyles}>
      <h2 id={id} className={`mb-4 ${cardTitleStyles}`}>{title}</h2>
      {children}
    </section>
  );
}
