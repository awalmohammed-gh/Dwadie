import Link from "next/link";
import { WhatsAppIcon } from "@/app/_components/WhatsAppIcon";
import { BeautyOrderItems } from "@/components/store-website/beauty/BeautyOrderItems";
import { beautyButtonStyles } from "@/components/store-website/beauty/beautyStyles";
import { cartSubtotal } from "@/lib/cart";
import type { DeliveryMethod, OptionsByProduct } from "@/lib/checkout";
import { formatCedis } from "@/lib/format-price";
import { storeGreetingMessage } from "@/lib/storefront";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import type { ShopOrder } from "@/lib/types";

// The order at a Beauty store's checkout (17.35): what is in it, what it costs
// and the button that sends it. From 1024px it stays in view while the form
// scrolls.
//
// The button submits the form around it (BeautyCheckout).

type BeautyCheckoutSummaryProps = {
  order: ShopOrder;
  /** What the products' options are called. */
  productOptions: OptionsByProduct;
  deliveryMethod: DeliveryMethod;
  /** False when the shop has no usable WhatsApp number. */
  canBeSent: boolean;
  /** The bag, to change what is ordered. Left out for "Buy now". */
  bagHref?: string;
};

// ── Styles ───────────────────────────────────────────────────

const cardStyles =
  "scroll-mt-4 overflow-hidden rounded-control border border-store-primary/15 bg-surface " +
  "lg:sticky lg:top-6";
const headerStyles =
  "flex min-h-14 items-center justify-between gap-4 bg-store-band px-5 text-store-primary sm:px-6";
const bodyStyles = "px-5 pb-6 sm:px-6";

// Four products at most are in view beside the form; more of them scroll.
const listStyles =
  "relative -mx-2 space-y-5 px-2 py-6 lg:max-h-[26rem] lg:overflow-y-auto";

const rowStyles = "flex items-baseline justify-between gap-4";
const lineStyles = "border-t border-store-primary/12";
const noteStyles = "text-[15px] leading-6 text-foreground/80";
const linkStyles =
  "font-semibold text-store-primary underline decoration-store-primary/40 underline-offset-4 " +
  "hover:decoration-store-primary";

export function BeautyCheckoutSummary({
  order,
  productOptions,
  deliveryMethod,
  canBeSent,
  bagHref,
}: BeautyCheckoutSummaryProps) {
  const { shop, items } = order;
  const total = formatCedis(cartSubtotal(items));
  const contactHref = buildWhatsAppUrl(shop.whatsAppNumber, storeGreetingMessage(shop));

  return (
    <section id="checkout-summary" aria-labelledby="checkout-summary-heading" className={cardStyles}>
      <div className={headerStyles}>
        <h2 id="checkout-summary-heading" className="font-heading text-xl leading-snug font-semibold">
          Order summary
        </h2>
        {bagHref !== undefined && (
          <Link href={bagHref} className={`${linkStyles} inline-flex min-h-11 items-center text-[15px]`}>
            Edit bag
          </Link>
        )}
      </div>

      <div className={bodyStyles}>
        <BeautyOrderItems order={order} productOptions={productOptions} className={listStyles} />

        <dl className={`${lineStyles} space-y-2.5 py-5 text-base`}>
          <div className={rowStyles}>
            <dt className="text-foreground/80">Subtotal</dt>
            <dd className="tabular-nums">{total}</dd>
          </div>
          <div className={rowStyles}>
            <dt className="text-foreground/80">Delivery fee</dt>
            <dd>{deliveryMethod === "delivery" ? "Confirmed by seller" : "None for pickup"}</dd>
          </div>
        </dl>
        <p className={`${lineStyles} ${rowStyles} pt-5 text-xl font-semibold`}>
          <span>Items total</span>
          <span className="tabular-nums">{total}</span>
        </p>

        {!canBeSent && (
          <p className={`mt-6 ${noteStyles}`}>
            {shop.name} hasn&apos;t added a WhatsApp number yet, so this order can&apos;t be sent.
          </p>
        )}

        {canBeSent && (
          <>
            <button
              type="submit"
              className={`${beautyButtonStyles} mt-5 min-h-14! w-full text-base!`}
            >
              <WhatsAppIcon className="size-5.5 shrink-0" />
              Send order via WhatsApp
            </button>

            <p className={`mt-4 ${noteStyles}`}>
              Nothing is paid here. {shop.name} confirms the order, then you agree on payment and
              delivery in the chat.{" "}
              <a href={contactHref} target="_blank" rel="noopener noreferrer" className={linkStyles}>
                Ask a question first
              </a>
            </p>
          </>
        )}
      </div>
    </section>
  );
}
