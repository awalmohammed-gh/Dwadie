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
// and the button that sends it. It stands on the page's blush panel, so it has
// no box of its own, and stays in view while the form scrolls.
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
  /** Empties the bag, offered after sending so the same order isn't sent
      twice. Left out for "Buy now". */
  onClearBag?: () => void;
};

// ── Styles ───────────────────────────────────────────────────

const sectionStyles = "border-t border-store-primary/20";
const rowStyles = "flex items-baseline justify-between gap-4";
const noteStyles = "text-[15px] leading-6 text-foreground/80";
const linkStyles =
  "font-semibold text-store-primary underline decoration-store-primary/40 underline-offset-4 " +
  "hover:decoration-store-primary";
const sentStyles = "mt-5 rounded-control bg-surface p-5 text-[15px] leading-6";

export function BeautyCheckoutSummary({
  order,
  productOptions,
  deliveryMethod,
  canBeSent,
  sentHref,
  onClearBag,
}: BeautyCheckoutSummaryProps) {
  const { shop, items } = order;
  const total = formatCedis(cartSubtotal(items));
  const contactHref = buildWhatsAppUrl(shop.whatsAppNumber, storeGreetingMessage(shop));

  return (
    <section aria-labelledby="checkout-summary" className="lg:sticky lg:top-10">
      <h2 id="checkout-summary" className="font-heading text-2xl leading-tight font-semibold">
        Order summary
      </h2>

      <ul role="list" className="mt-6 space-y-5 pb-6">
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
                sizes="72px"
                className="size-18! shrink-0 rounded-control"
              />
              <div className="min-w-0 flex-1">
                <p className="font-heading text-base leading-[1.35] font-semibold">
                  {item.productName}
                </p>
                <p className={noteStyles}>
                  {optionText !== "" && `${optionText}, `}Qty {item.quantity}
                </p>
              </div>
              <p className="shrink-0 text-base font-medium tabular-nums">
                {formatCedis(itemTotal(item))}
              </p>
            </li>
          );
        })}
      </ul>

      <dl className={`${sectionStyles} space-y-3 py-6 text-base`}>
        <div className={rowStyles}>
          <dt className="text-foreground/80">Subtotal</dt>
          <dd className="tabular-nums">{total}</dd>
        </div>
        <div className={rowStyles}>
          <dt className="text-foreground/80">Delivery fee</dt>
          <dd>{deliveryMethod === "delivery" ? "Confirmed by seller" : "None for pickup"}</dd>
        </div>
      </dl>
      <p className={`${sectionStyles} ${rowStyles} pt-5 text-xl font-semibold`}>
        <span className="font-heading">Items total</span>
        <span className="tabular-nums">{total}</span>
      </p>

      {!canBeSent && (
        <p className={`mt-7 ${noteStyles}`}>
          {shop.name} hasn&apos;t added a WhatsApp number yet, so this order can&apos;t be sent.
        </p>
      )}

      {canBeSent && (
        <>
          <button type="submit" className={`${beautyButtonStyles} mt-7 min-h-14! w-full text-base!`}>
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
            You agree on payment and delivery with {shop.name} there.{" "}
            <a href={contactHref} target="_blank" rel="noopener noreferrer" className={linkStyles}>
              Contact the store
            </a>{" "}
            if you have a question first.
          </p>
        </>
      )}
    </section>
  );
}
