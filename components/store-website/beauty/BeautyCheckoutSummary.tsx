import Link from "next/link";
import { WhatsAppIcon } from "@/app/_components/WhatsAppIcon";
import { ProductImage } from "@/components/marketplace/ProductImage";
import { beautyButtonStyles } from "@/components/store-website/beauty/beautyStyles";
import { cartSubtotal, itemTotal } from "@/lib/cart";
import {
  productKey,
  shortOptionText,
  type DeliveryMethod,
  type OptionsByProduct,
} from "@/lib/checkout";
import { formatCedis } from "@/lib/format-price";
import { storeGreetingMessage } from "@/lib/storefront";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import type { ShopOrder } from "@/lib/types";

// The order at a Beauty store's checkout (17.35): what is in it, what it costs
// and the button that sends it, then what happens after sending. From 1024px it
// stays in view while the form scrolls.
//
// The button submits the form around it (BeautyCheckout).

type BeautyCheckoutSummaryProps = {
  order: ShopOrder;
  /** What the products' options are called. */
  productOptions: OptionsByProduct;
  deliveryMethod: DeliveryMethod;
  /** False when the shop has no usable WhatsApp number. */
  canBeSent: boolean;
  /** The order's WhatsApp link, once the shopper has pressed send. */
  sentHref?: string;
  /** The bag, to change what is ordered. Left out for "Buy now". */
  bagHref?: string;
  /** Empties the bag, offered after sending so the same order isn't sent
      twice. Left out for "Buy now". */
  onClearBag?: () => void;
};

// ── Styles ───────────────────────────────────────────────────

const cardStyles =
  "scroll-mt-4 overflow-hidden rounded-control border border-store-primary/15 bg-surface " +
  "lg:sticky lg:top-6";
const headerStyles =
  "flex min-h-14 items-center justify-between gap-4 bg-store-band px-5 text-store-primary sm:px-6";
const bodyStyles = "px-5 pb-6 sm:px-6";

const quantityStyles =
  "absolute -top-2 -right-2 grid h-6 min-w-6 place-items-center rounded-full bg-store-primary px-1.5 " +
  "text-xs leading-none font-semibold text-surface tabular-nums ring-2 ring-surface";
// Four products at most are in view beside the form; more of them scroll.
const listStyles =
  "relative -mx-2 space-y-5 px-2 py-6 lg:max-h-[26rem] lg:overflow-y-auto";

const rowStyles = "flex items-baseline justify-between gap-4";
const lineStyles = "border-t border-store-primary/12";
const noteStyles = "text-[15px] leading-6 text-foreground/80";
const linkStyles =
  "font-semibold text-store-primary underline decoration-store-primary/40 underline-offset-4 " +
  "hover:decoration-store-primary";
const sentStyles = "mt-4 rounded-control bg-store-band p-4 text-[15px] leading-6";

export function BeautyCheckoutSummary({
  order,
  productOptions,
  deliveryMethod,
  canBeSent,
  sentHref,
  bagHref,
  onClearBag,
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
        <ul role="list" className={listStyles}>
          {items.map((item) => {
            const optionText = shortOptionText(
              productOptions[productKey(shop.slug, item.productSlug)],
              item.variantName,
            );
            return (
              <li key={item.id} className="flex items-center gap-4">
                <div className="relative shrink-0">
                  <ProductImage
                    src={item.imageSrc}
                    alt=""
                    sizes="64px"
                    className="size-16! rounded-control border border-store-primary/12"
                  />
                  <span className={quantityStyles}>
                    <span className="sr-only">Quantity </span>
                    {item.quantity}
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-base leading-6 font-medium">{item.productName}</p>
                  {optionText !== "" && (
                    <p className="text-sm leading-5 text-muted-foreground">{optionText}</p>
                  )}
                </div>
                <p className="shrink-0 text-base font-medium tabular-nums">
                  {formatCedis(itemTotal(item))}
                </p>
              </li>
            );
          })}
        </ul>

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

            {/* Always on the page, so screen readers read the words when they
                appear. */}
            <div role="status">
              {sentHref !== undefined && (
                <div className={sentStyles}>
                  <p>
                    <strong className="font-semibold">Your order is written out in WhatsApp.</strong>{" "}
                    Press send there, and {shop.name} will reply to confirm it. Nothing opened?{" "}
                    <a href={sentHref} target="_blank" rel="noreferrer" className={linkStyles}>
                      Open WhatsApp
                    </a>
                  </p>
                  {onClearBag !== undefined && (
                    <p className="mt-3">
                      Already sent it?{" "}
                      <button type="button" onClick={onClearBag} className={linkStyles}>
                        Clear your bag
                      </button>
                    </p>
                  )}
                </div>
              )}
            </div>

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
