import { WhatsAppIcon } from "@/app/_components/WhatsAppIcon";
import { ProductImage } from "@/components/marketplace/ProductImage";
import {
  fragranceButtonStyles,
  fragranceCardHeadingStyles,
  fragranceCardStyles,
} from "@/components/store-website/fragrance/fragranceStyles";
import { cartSubtotal, itemTotal } from "@/lib/cart";
import {
  productKey,
  shortOptionText,
  type DeliveryMethod,
  type OptionsByProduct,
} from "@/lib/checkout";
import { formatCedis } from "@/lib/format-price";
import type { ShopOrder } from "@/lib/types";

// The order on a Fragrance store's checkout (17.50): the bottles, what they
// cost, and the button that sends it. From 1024px it stays in view.
//
// Used inside the checkout's Client Component. The button submits its form.

type FragranceCheckoutSummaryProps = {
  order: ShopOrder;
  /** What the products' options are called. */
  productOptions: OptionsByProduct;
  deliveryMethod: DeliveryMethod;
  /** False when the store has no WhatsApp number to send to. */
  canBeSent: boolean;
};

// ── Styles ───────────────────────────────────────────────────

// An item's words and its price: side by side, or the price under the words
// where the card is narrow (phones, and 1024 to 1279px).
const itemWordsStyles =
  "flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4 " +
  "lg:max-xl:flex-col lg:max-xl:items-start lg:max-xl:gap-1";

const lineStyles = "border-t border-store-primary/20";
const rowStyles = "flex items-baseline justify-between gap-4";
const sendButtonStyles = `${fragranceButtonStyles} mt-5 min-h-14! w-full rounded-md! px-4! text-base!`;
const noteStyles = "mt-3.5 text-[15px] leading-6 text-foreground/80";

export function FragranceCheckoutSummary({
  order,
  productOptions,
  deliveryMethod,
  canBeSent,
}: FragranceCheckoutSummaryProps) {
  const { shop, items } = order;
  const total = formatCedis(cartSubtotal(items));
  const isDelivery = deliveryMethod === "delivery";

  return (
    <section
      aria-labelledby="checkout-summary"
      className={`${fragranceCardStyles} min-w-0 lg:sticky lg:top-6`}
    >
      <h2 id="checkout-summary" className={fragranceCardHeadingStyles}>
        Order summary
      </h2>
      <p className="mt-1 text-base">{shop.name}</p>

      <ul role="list" className="mt-4 space-y-4">
        {items.map((item) => {
          const optionText = shortOptionText(
            productOptions[productKey(shop.slug, item.productSlug)],
            item.variantName,
          );
          return (
            <li key={item.id} className="flex items-center gap-4">
              <ProductImage
                src={item.imageSrc}
                alt=""
                sizes="104px"
                className="size-22! shrink-0 rounded-md lg:size-26!"
              />
              <div className={itemWordsStyles}>
                <div className="min-w-0">
                  <p className="font-heading text-lg leading-6 font-semibold wrap-break-word">
                    {item.productName}
                  </p>
                  {optionText !== "" && (
                    <p className="mt-0.5 text-[15px] leading-6 text-foreground/80">{optionText}</p>
                  )}
                  <p className="mt-0.5 text-[15px] leading-6 text-foreground/80">
                    Qty: {item.quantity}
                  </p>
                </div>
                <p className="shrink-0 text-base font-semibold tabular-nums">
                  {formatCedis(itemTotal(item))}
                </p>
              </div>
            </li>
          );
        })}
      </ul>

      <dl className="mt-5 text-base">
        <div className={`${rowStyles} ${lineStyles} pt-4`}>
          <dt>Subtotal</dt>
          <dd className="tabular-nums">{total}</dd>
        </div>
        <div className={`${rowStyles} mt-3`}>
          <dt className="shrink-0">Delivery fee</dt>
          <dd className="text-right text-foreground/75">
            {isDelivery ? "Confirmed by seller" : "None for pickup"}
          </dd>
        </div>
        <div className={`${rowStyles} ${lineStyles} mt-4 pt-4 text-xl font-semibold`}>
          <dt className="font-heading">Items total</dt>
          <dd className="tabular-nums">{total}</dd>
        </div>
      </dl>

      {canBeSent ? (
        <>
          <button type="submit" className={sendButtonStyles}>
            <WhatsAppIcon className="size-5.5 shrink-0" />
            Send order via WhatsApp
          </button>
          <p className={noteStyles}>
            Your order opens in WhatsApp. Confirm payment and {isDelivery ? "delivery" : "pickup"}{" "}
            with the seller.
          </p>
        </>
      ) : (
        <p className={noteStyles}>
          {shop.name} hasn&apos;t added a WhatsApp number yet, so this order can&apos;t be sent.
        </p>
      )}
    </section>
  );
}
