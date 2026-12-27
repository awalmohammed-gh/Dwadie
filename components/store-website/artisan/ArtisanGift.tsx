import type { ChangeCheckoutValue } from "@/components/checkout/useCheckout";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { longestGiftMessage, type CheckoutErrors, type CheckoutValues } from "@/lib/checkout";

// Sending a piece as a gift from an Artisan store (17.55): who it is for, what
// to write, and a small card that shows the words as they are typed.
//
// The answers go to the shop as requests in the WhatsApp message. The page
// doesn't promise wrapping or a printed card, because each shop decides that.
//
// Used inside ArtisanCheckout, a Client Component.

type ArtisanGiftProps = {
  values: CheckoutValues;
  errors: CheckoutErrors;
  change: ChangeCheckoutValue;
  shopName: string;
};

// ── Styles ───────────────────────────────────────────────────

const layoutStyles = "mt-6 grid grid-cols-1 gap-x-5 gap-y-6 sm:grid-cols-2";

// The gift card: the store's band colour, with a thin line inside its edge.
const cardStyles =
  "flex min-h-52 flex-1 flex-col bg-store-band p-6 font-heading text-lg leading-7 " +
  "outline -outline-offset-8 outline-store-accent";
const messageStyles = "mt-2 flex-1 wrap-break-word whitespace-pre-line";
const emptyMessageStyles = "mt-2 flex-1 text-foreground/65 italic";

const hidePriceStyles =
  "mt-5 flex min-h-11 w-fit cursor-pointer items-center gap-3 text-base leading-6 " +
  "[&_input]:size-5 [&_input]:shrink-0 [&_input]:cursor-pointer [&_input]:accent-store-action";

const optionalMark = <span className="font-normal text-muted-foreground">(optional)</span>;

export function ArtisanGift({ values, errors, change, shopName }: ArtisanGiftProps) {
  const giftMessage = values.giftMessage.trim();

  return (
    <>
      <div className={layoutStyles}>
        <div className="grid content-start gap-5">
          <Input
            label="Their name"
            name="giftFor"
            autoComplete="off"
            placeholder="e.g. Adwoa"
            required
            value={values.giftFor}
            onChange={(event) => change("giftFor", event.target.value)}
            error={errors.giftFor}
          />
          <Input
            label={<>Their phone number {optionalMark}</>}
            name="giftPhone"
            type="tel"
            autoComplete="off"
            placeholder="e.g. 024 123 4567"
            value={values.giftPhone}
            onChange={(event) => change("giftPhone", event.target.value)}
            error={errors.giftPhone}
          />
          <Textarea
            label={<>Your message {optionalMark}</>}
            name="giftMessage"
            placeholder="e.g. Happy new home!"
            maxLength={longestGiftMessage}
            value={values.giftMessage}
            onChange={(event) => change("giftMessage", event.target.value)}
            className="[&_textarea]:min-h-24"
          />
        </div>

        <figure className="flex min-w-0 flex-col">
          <div className={cardStyles}>
            <p className="wrap-break-word text-store-accent">To {values.giftFor.trim() || "..."}</p>
            {giftMessage !== "" && <p className={messageStyles}>{giftMessage}</p>}
            {giftMessage === "" && (
              <p className={emptyMessageStyles}>Your message shows here as you type.</p>
            )}
            <p className="mt-3 text-right wrap-break-word">{values.fullName.trim() || "Your name"}</p>
          </div>
          <figcaption className="mt-2.5 text-sm leading-5 text-foreground/75">
            {shopName} gets these words with your order. Ask them how gifts are wrapped.
          </figcaption>
        </figure>
      </div>

      <label className={hidePriceStyles}>
        <input
          type="checkbox"
          name="hidePrice"
          checked={values.hidePrice}
          onChange={(event) => change("hidePrice", event.target.checked)}
        />
        Please leave the price out of the parcel
      </label>
    </>
  );
}
