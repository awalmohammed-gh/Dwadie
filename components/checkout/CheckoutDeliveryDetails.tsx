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

const fieldsStyles = "grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-x-6 [&_label]:text-sm";
const continueStyles =
  "inline-flex min-h-12 w-full items-center justify-center rounded-md border border-forest/45 px-8 " +
  "text-[15px] font-semibold text-forest transition-colors hover:border-forest hover:bg-primary-soft sm:w-auto";
const detailsStyles = "text-[15px] leading-6 text-muted-foreground";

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
        <div className={detailsStyles}>
          <PickupPlaces orders={orders} />
        </div>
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
    <div className={detailsStyles}>
      <p className="font-medium text-foreground">{choice?.name}</p>
      <p>
        {isPickup
          ? "The exact place and time are agreed on WhatsApp."
          : "The delivery fee and time are agreed on WhatsApp."}
      </p>

      <p className="mt-4 font-medium wrap-anywhere text-foreground">{values.fullName.trim()}</p>
      <p>{formatWhatsAppNumber(values.dialCode, values.whatsAppNumber)}</p>
      {isPickup && (
        <div className="mt-4">
          <PickupPlaces orders={orders} />
        </div>
      )}
      {!isPickup && <DeliveryAddress values={values} />}
    </div>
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
      <ul role="list" className="font-medium text-foreground">
        {orders.map(({ shop }) => (
          <li key={shop.slug}>{shop.name}, {shop.location}</li>
        ))}
      </ul>
    </>
  );
}
