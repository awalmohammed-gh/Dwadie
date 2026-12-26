"use client";

// The checkout's form (17.26): the shopper's details on the left, the order
// on the right. Sending checks the details, then opens WhatsApp with the
// whole order written out for the shopper to send.
//
// Opening WhatsApp doesn't place the order or empty the bag (CA5): the order
// exists once the shop replies. What the shopper types is never saved (CT6).
//
// Client Component: it reads the saved bag and keeps what is typed.

import { useState, type FormEvent, type ReactNode } from "react";
import { MapPin, ShoppingBag } from "lucide-react";
import { useCart, useCartRestored } from "@/components/cart/useCart";
import { CheckoutPhoneField } from "@/components/checkout/CheckoutPhoneField";
import { CheckoutSummary } from "@/components/checkout/CheckoutSummary";
import { DeliveryMethodPicker } from "@/components/checkout/DeliveryMethodPicker";
import { RegionSelector } from "@/components/onboarding/RegionSelector";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { EmptyState } from "@/components/ui/EmptyState";
import { Input } from "@/components/ui/Input";
import { Spinner } from "@/components/ui/Spinner";
import { Textarea } from "@/components/ui/Textarea";
import {
  buildCheckoutMessage,
  checkCheckout,
  emptyCheckout,
  hasErrors,
  type CheckoutErrors,
  type CheckoutValues,
} from "@/lib/checkout";
import { focusFirstFieldWithError } from "@/lib/form-focus";
import { marketplacePageHref } from "@/lib/marketplace";
import { storeGreetingMessage } from "@/lib/storefront";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import type { CartItem, StorefrontStore, VendorProduct } from "@/lib/types";

type CheckoutFormProps = {
  store: StorefrontStore;
  /** The store's products, to name the chosen options. */
  products: VendorProduct[];
  /** "Buy now": order only this. Left out, everything in the bag from the
      store is ordered. */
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

const optionalMark = <span className="font-normal text-muted-foreground">(optional)</span>;

export function CheckoutForm({ store, products, buyNow }: CheckoutFormProps) {
  const cart = useCart(store.slug);
  const bagIsRead = useCartRestored();
  const [values, setValues] = useState<CheckoutValues>(emptyCheckout);

  // Mistakes show after the first try to send, then follow the typing.
  const [triedToSend, setTriedToSend] = useState(false);
  const [sent, setSent] = useState(false);

  const items = buyNow !== undefined ? [buyNow] : cart.items;
  const currentErrors = checkCheckout(values);
  const isComplete = !hasErrors(currentErrors);
  const errors: CheckoutErrors = triedToSend ? currentErrors : {};

  const contactHref = buildWhatsAppUrl(store.whatsAppNumber, storeGreetingMessage(store));
  const orderHref = buildWhatsAppUrl(
    store.whatsAppNumber,
    buildCheckoutMessage(store.name, items, values),
  );

  function change(field: keyof CheckoutValues, value: string) {
    setValues({ ...values, [field]: value });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setTriedToSend(true);
    if (!isComplete) {
      focusFirstFieldWithError(event.currentTarget, currentErrors);
      return;
    }
    window.open(orderHref, "_blank", "noopener,noreferrer");
    setSent(true);
  }

  if (buyNow === undefined && !bagIsRead) {
    return (
      <div className="flex justify-center py-24">
        <Spinner label="Loading your order" />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <EmptyState
        icon={<ShoppingBag />}
        title={`Nothing from ${store.name} in your bag`}
        description="Add a product to your bag first, then come back to check out."
        action={<ButtonLink href={marketplacePageHref}>Browse the marketplace</ButtonLink>}
      />
    );
  }

  return (
    // noValidate: the page shows its own messages, not the browser's.
    <form noValidate onSubmit={handleSubmit} className={layoutStyles}>
      <div className={`min-w-0 space-y-5 ${fieldLookStyles}`}>
        <CheckoutCard id="contact-title" title="Contact information">
          <div className="space-y-5">
            <Input
              label="Full name"
              name="fullName"
              autoComplete="name"
              placeholder="e.g. Kwame Mensah"
              required
              value={values.fullName}
              onChange={(event) => change("fullName", event.target.value)}
              error={errors.fullName}
            />
            <CheckoutPhoneField
              dialCode={values.dialCode}
              number={values.whatsAppNumber}
              onDialCodeChange={(dialCode) => change("dialCode", dialCode)}
              onNumberChange={(number) => change("whatsAppNumber", number)}
              error={errors.whatsAppNumber}
            />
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
            <p className="flex items-start gap-3 text-[15px] leading-relaxed text-muted-foreground">
              <MapPin aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-forest" />
              <span>
                <strong className="text-foreground">{store.name}, {store.location}.</strong>{" "}
                The seller will tell you the exact place and time on WhatsApp.
              </span>
            </p>
          </CheckoutCard>
        )}

        {values.deliveryMethod === "delivery" && (
          <CheckoutCard id="address-title" title="Delivery address">
            <div className="grid gap-5 sm:grid-cols-2 sm:gap-x-6">
              <RegionSelector
                required
                value={values.region}
                onChange={(region) => change("region", region)}
                error={errors.region}
              />
              <Input
                label="City / town"
                name="city"
                autoComplete="address-level2"
                placeholder="e.g. Accra"
                required
                value={values.city}
                onChange={(event) => change("city", event.target.value)}
                error={errors.city}
              />
              <Input
                label="Area or street address"
                name="streetAddress"
                autoComplete="street-address"
                placeholder="e.g. Spintex"
                required
                value={values.streetAddress}
                onChange={(event) => change("streetAddress", event.target.value)}
                error={errors.streetAddress}
              />
              <Input
                label={<>GhanaPost GPS address {optionalMark}</>}
                name="gpsAddress"
                autoComplete="off"
                autoCapitalize="characters"
                placeholder="e.g. GA-123-4567"
                value={values.gpsAddress}
                onChange={(event) => change("gpsAddress", event.target.value)}
                error={errors.gpsAddress}
              />
              <Textarea
                label={<>Landmark / delivery instructions {optionalMark}</>}
                name="landmark"
                placeholder="e.g. Near the Spintex Police Station, white gate."
                value={values.landmark}
                onChange={(event) => change("landmark", event.target.value)}
                className="sm:col-span-2 [&_textarea]:min-h-20"
              />
            </div>
          </CheckoutCard>
        )}
      </div>

      <CheckoutSummary
        storeName={store.name}
        items={items}
        products={products}
        deliveryMethod={values.deliveryMethod}
        contactHref={contactHref}
        sentHref={sent && isComplete ? orderHref : undefined}
        className={summaryPosition}
      />
    </form>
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
