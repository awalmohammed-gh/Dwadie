import { CheckoutPhoneField } from "@/components/checkout/CheckoutPhoneField";
import type { ChangeCheckoutValue } from "@/components/checkout/useCheckout";
import { RegionSelector } from "@/components/onboarding/RegionSelector";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import type { CheckoutErrors, CheckoutValues } from "@/lib/checkout";

// The boxes a shopper fills in at a checkout (17.26): who they are, and where
// the order goes. The page around them sets the layout.
//
// Used inside a checkout's Client Component, which keeps the values.

type CheckoutFieldsProps = {
  values: CheckoutValues;
  errors: CheckoutErrors;
  change: ChangeCheckoutValue;
};

const optionalMark = <span className="font-normal text-muted-foreground">(optional)</span>;

export function CheckoutContactFields({
  values,
  errors,
  change,
  hasShortPhoneExample,
}: CheckoutFieldsProps & { hasShortPhoneExample?: boolean }) {
  return (
    <>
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
        hasShortExample={hasShortPhoneExample}
      />
    </>
  );
}

/** For a grid with two columns: the directions take both. */
export function CheckoutAddressFields({ values, errors, change }: CheckoutFieldsProps) {
  return (
    <>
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
    </>
  );
}
