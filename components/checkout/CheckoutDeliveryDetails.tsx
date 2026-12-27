import type { ReactNode } from "react";
import { MapPin } from "lucide-react";
import {
  CheckoutAddressFields,
  CheckoutContactFields,
} from "@/components/checkout/CheckoutFields";
import { deliveryChoices, DeliveryMethodPicker } from "@/components/checkout/DeliveryMethodPicker";
import type { Checkout } from "@/components/checkout/useCheckout";
import { formatGpsAddress, type CheckoutValues } from "@/lib/checkout";
import { formatWhatsAppNumber } from "@/lib/onboarding";
import type { ShopOrder } from "@/lib/types";

// "Delivery details" at the marketplace's checkout (17.47), in its two forms:
//
//   CheckoutDeliveryForm     what the shopper fills in, with "Continue"
//   CheckoutDeliverySummary  the same details in a few lines, once complete
//
// Used inside the checkout's Client Component, which keeps the values.

// ── Styles ───────────────────────────────────────────────────

const fieldsStyles = "grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-x-6 [&_label]:font-semibold";
const continueStyles =
  "inline-flex min-h-12 w-full items-center justify-center rounded-lg border-[1.5px] border-forest px-8 " +
  "text-base font-bold text-forest transition-colors hover:bg-primary-soft sm:w-auto";
const addressBoxStyles =
  "mt-4 flex gap-3 rounded-lg border border-input/60 p-4 text-[15px] leading-6 text-muted-foreground";

// ── Filling in ───────────────────────────────────────────────

type CheckoutDeliveryFormProps = {
  checkout: Checkout;
  /** Tells the checkout's form which of its two buttons was pressed. */
  continueButtonId: string;
};

export function CheckoutDeliveryForm({ checkout, continueButtonId }: CheckoutDeliveryFormProps) {
  const { orders, values, errors, change } = checkout;
  const fields = { values, errors, change };

  return (
    <div className="space-y-6">
      <DeliveryMethodPicker
        value={values.deliveryMethod}
        onChange={(method) => change("deliveryMethod", method)}
      />

      {values.deliveryMethod === "pickup" && (
        <DetailsBox>
          <PickupPlaces orders={orders} />
        </DetailsBox>
      )}

      <div className={fieldsStyles}>
        <CheckoutContactFields {...fields} hasShortPhoneExample />
        {values.deliveryMethod === "delivery" && <CheckoutAddressFields {...fields} />}
      </div>

      <button type="submit" id={continueButtonId} className={continueStyles}>
        Continue
      </button>
    </div>
  );
}

// ── Filled in ────────────────────────────────────────────────

export function CheckoutDeliverySummary({ orders, values }: { orders: ShopOrder[]; values: CheckoutValues }) {
  const isPickup = values.deliveryMethod === "pickup";
  const choice = deliveryChoices.find(({ method }) => method === values.deliveryMethod);

  return (
    <>
      <div className="flex items-start gap-3">
        {choice !== undefined && (
          <choice.Icon aria-hidden="true" strokeWidth={1.75} className="mt-0.5 size-7 shrink-0 text-forest" />
        )}
        <div>
          <p className="font-bold">{choice?.name}</p>
          <p className="mt-0.5 text-[15px] leading-6 text-muted-foreground">
            {isPickup
              ? "The exact place and time are agreed on WhatsApp."
              : "The delivery fee and time are agreed on WhatsApp."}
          </p>
        </div>
      </div>

      <DetailsBox>
        <p className="font-bold wrap-anywhere text-foreground">{values.fullName.trim()}</p>
        <p>{formatWhatsAppNumber(values.dialCode, values.whatsAppNumber)}</p>
        {isPickup && (
          <div className="mt-2">
            <PickupPlaces orders={orders} />
          </div>
        )}
        {!isPickup && <DeliveryAddress values={values} />}
      </DetailsBox>
    </>
  );
}

function DeliveryAddress({ values }: { values: CheckoutValues }) {
  const address = [values.streetAddress, values.city, values.region].map((part) => part.trim());
  const gpsAddress = formatGpsAddress(values.gpsAddress);
  const landmark = values.landmark.trim();

  return (
    <div className="wrap-anywhere">
      <p>{address.join(", ")}</p>
      {gpsAddress !== undefined && <p>GhanaPost GPS: {gpsAddress}</p>}
      {landmark !== "" && <p>{landmark}</p>}
    </div>
  );
}

/** Where the shopper collects the order: each shop has its own place. */
function PickupPlaces({ orders }: { orders: ShopOrder[] }) {
  return (
    <>
      <p>{orders.length === 1 ? "Collect from:" : "Collect from each vendor:"}</p>
      <ul role="list" className="font-semibold text-foreground">
        {orders.map(({ shop }) => (
          <li key={shop.slug}>{shop.name}, {shop.location}</li>
        ))}
      </ul>
    </>
  );
}

/** A bordered box with a map pin. */
function DetailsBox({ children }: { children: ReactNode }) {
  return (
    <div className={addressBoxStyles}>
      <MapPin aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-forest" />
      <div className="min-w-0">{children}</div>
    </div>
  );
}
