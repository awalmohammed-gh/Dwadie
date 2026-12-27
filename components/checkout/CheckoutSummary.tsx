import Image from "next/image";
import { ImageOff, MessageCircle, ShieldCheck, Store } from "lucide-react";
import { WhatsAppIcon } from "@/app/_components/WhatsAppIcon";
import { cartSubtotal, itemTotal, orderLines } from "@/lib/cart";
import {
  productKey,
  shortOptionText,
  type DeliveryMethod,
  type OptionsByProduct,
} from "@/lib/checkout";
import { formatCedis } from "@/lib/format-price";
import { storeGreetingMessage } from "@/lib/storefront";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import type { CartItem, ShopOrder } from "@/lib/types";

// "Order summary" at checkout (17.26): what is being ordered, what it costs
// and the button that sends it.
//
//   one shop        its name is above the items, and it can be contacted
//   several shops   one list of items, each with its seller's name (17.28)
//
// The button submits the form around it. The checkout checks the details and
// opens WhatsApp.

type CheckoutSummaryProps = {
  orders: ShopOrder[];
  /** What the products' options are called. */
  productOptions: OptionsByProduct;
  deliveryMethod: DeliveryMethod;
  /** False when the shop has no usable WhatsApp number. */
  canBeSent: boolean;
  /** The order's WhatsApp link, once the shopper has pressed send. */
  sentHref: string | undefined;
  /** Empties the cart, offered after sending so the same order isn't sent
      twice. Left out for "Buy now". */
  onClearCart?: () => void;
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

const panelStyles = "rounded-2xl border border-border bg-surface p-5 sm:p-7";
const sectionStyles = "border-t border-border py-5";

// A label on the left, an amount on the right.
const rowStyles = "flex items-baseline justify-between gap-4";

const sendButtonStyles =
  "inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-xl px-4 " +
  "bg-forest text-base font-bold text-surface transition-colors hover:bg-primary-hover sm:text-lg " +
  "max-[359px]:gap-2 max-[359px]:px-2 max-[359px]:text-sm";
const contactStyles =
  "inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-xl px-4 " +
  "border-[1.5px] border-forest text-[15px] font-bold text-forest transition-colors hover:bg-primary-soft";

const noNumberStyles = "rounded-xl bg-warning-soft px-4 py-3 text-sm text-warning-strong";
const sentStyles = "mt-4 rounded-xl bg-primary-soft px-4 py-3 text-sm leading-relaxed text-forest";
const clearCartStyles =
  "mt-2 inline-flex min-h-11 items-center justify-center rounded-lg px-4 " +
  "border border-forest bg-surface font-bold transition-colors hover:bg-primary-soft";

export function CheckoutSummary({
  orders,
  productOptions,
  deliveryMethod,
  canBeSent,
  sentHref,
  onClearCart,
  className = "",
}: CheckoutSummaryProps) {
  const lines = orderLines(orders);
  const total = formatCedis(cartSubtotal(lines.map(({ item }) => item)));
  const deliveryFee = deliveryMethod === "delivery" ? "Confirmed by seller" : "None for pickup";

  const onlyShop = orders.length === 1 ? orders[0]?.shop : undefined;
  const contactHref =
    onlyShop && buildWhatsAppUrl(onlyShop.whatsAppNumber, storeGreetingMessage(onlyShop));

  return (
    <section aria-labelledby="summary-title" className={`${panelStyles} ${className}`}>
      <h2 id="summary-title" className="font-heading text-2xl font-extrabold tracking-tight">
        Order summary
      </h2>

      {onlyShop !== undefined && (
        <div className="mt-4 flex items-center gap-3 border-t border-border py-3.5">
          <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-[#eaf8dc] text-forest">
            <Store aria-hidden="true" className="size-6" />
          </span>
          <h3 className="font-heading text-lg font-extrabold">{onlyShop.name}</h3>
        </div>
      )}

      <ul role="list" className={`${sectionStyles} space-y-5 ${onlyShop === undefined ? "mt-4" : ""}`}>
        {lines.map(({ shop, item }) => (
          <SummaryItem
            key={productKey(shop.slug, item.id)}
            item={item}
            optionText={shortOptionText(
              productOptions[productKey(shop.slug, item.productSlug)],
              item.variantName,
            )}
            sellerName={onlyShop === undefined ? shop.name : undefined}
            isOnlyItem={lines.length === 1}
          />
        ))}
      </ul>

      <dl className={`${sectionStyles} space-y-3 text-[15px]`}>
        <div className={rowStyles}>
          <dt>Subtotal</dt>
          <dd>{total}</dd>
        </div>
        <div className={rowStyles}>
          <dt>Delivery fee</dt>
          <dd className="text-muted-foreground">{deliveryFee}</dd>
        </div>
      </dl>

      <p className={`${sectionStyles} ${rowStyles} font-heading text-xl font-extrabold`}>
        <span>Items total</span>
        <span className="whitespace-nowrap">{total}</span>
      </p>

      {!canBeSent && (
        <p className={noNumberStyles}>
          {onlyShop?.name ?? "Dwadie"} hasn&apos;t added a WhatsApp number yet, so this order can&apos;t be sent.
        </p>
      )}

      {canBeSent && (
        <>
          <button type="submit" className={sendButtonStyles}>
            <WhatsAppIcon className="size-7 shrink-0" /> Send order via WhatsApp
          </button>

          {/* role="status" stays on the page even when empty, so screen
              readers read the words when they appear. */}
          <div role="status">
            {sentHref !== undefined && (
              <div className={sentStyles}>
                <p>
                  <strong>Your order is written out in WhatsApp.</strong> Press send there, and{" "}
                  {onlyShop === undefined ? "you" : onlyShop.name} will{" "}
                  {onlyShop === undefined ? "get a reply" : "reply"} to confirm it. Nothing opened?{" "}
                  <a href={sentHref} target="_blank" rel="noreferrer" className="font-bold underline underline-offset-4">
                    Open WhatsApp
                  </a>
                </p>
                {onClearCart !== undefined && (
                  <>
                    <p className="mt-3 border-t border-forest/15 pt-3">
                      Sent it? Clear your cart, so you don&apos;t order the same things twice.
                    </p>
                    <button type="button" onClick={onClearCart} className={clearCartStyles}>Clear cart</button>
                  </>
                )}
              </div>
            )}
          </div>

          <p className="mt-3.5 mb-5 text-sm leading-relaxed text-muted-foreground">
            Your order opens in WhatsApp. Confirm payment and delivery with{" "}
            {onlyShop === undefined ? "each seller" : "the seller"}.
          </p>

          <div className="border-t border-border pt-5">
            {onlyShop !== undefined && (
              <a href={contactHref} target="_blank" rel="noreferrer" className={`mb-4 ${contactStyles}`}>
                <MessageCircle aria-hidden="true" className="size-5.5 shrink-0" /> Contact {onlyShop.name}
              </a>
            )}
            <p className="flex items-start justify-center gap-2 text-[13px] leading-5 text-muted-foreground">
              <ShieldCheck aria-hidden="true" className="size-5 shrink-0 text-forest" />
              Payment is arranged directly with {onlyShop?.name ?? "each seller"} on WhatsApp.
            </p>
          </div>
        </>
      )}
    </section>
  );
}

type SummaryItemProps = {
  item: CartItem;
  optionText: string;
  /** Shown when the order is from several shops. */
  sellerName: string | undefined;
  /** One product alone gets a large photo; several get small ones. */
  isOnlyItem: boolean;
};

function SummaryItem({ item, optionText, sellerName, isOnlyItem }: SummaryItemProps) {
  const photoSize = isOnlyItem ? "size-24 sm:size-36" : "size-18";

  return (
    <li className="flex gap-4">
      <div className={`relative grid shrink-0 place-items-center overflow-hidden rounded-xl bg-muted ${photoSize}`}>
        {item.imageSrc !== undefined && (
          <Image src={item.imageSrc} alt="" fill sizes="144px" loading={isOnlyItem ? "eager" : "lazy"} className="object-cover" />
        )}
        {item.imageSrc === undefined && (
          <ImageOff aria-hidden="true" className="size-6 text-muted-foreground" />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <p className="font-heading leading-snug font-extrabold">{item.productName}</p>
        {optionText !== "" && <p className="mt-1 text-sm text-muted-foreground">{optionText}</p>}
        {sellerName !== undefined && (
          <p className="mt-1 text-sm text-muted-foreground">Sold by {sellerName}</p>
        )}
        <p className={`mt-1.5 flex-wrap text-[15px] ${rowStyles} gap-y-0.5`}>
          <span className="text-muted-foreground">Qty: {item.quantity}</span>
          <span className="font-extrabold whitespace-nowrap">{formatCedis(itemTotal(item))}</span>
        </p>
      </div>
    </li>
  );
}
