import Link from "next/link";
import { WhatsAppIcon } from "@/app/_components/WhatsAppIcon";
import { cartSubtotal, countItems, orderLines } from "@/lib/cart";
import type { DeliveryMethod } from "@/lib/checkout";
import { formatCedis } from "@/lib/format-price";
import type { ShopOrder } from "@/lib/types";

// "Order summary" at the marketplace's checkout (17.26, redesigned in 17.47):
// what the order costs, and the button that sends it.
//
//   from 1024px     one card beside the details, which stays in view
//   smaller screens a card after the details, and a bar with the total and
//                   the button that stays at the bottom of the screen
//
// The button submits the form around it. The checkout checks the details and
// opens WhatsApp.

type CheckoutSummaryProps = {
  orders: ShopOrder[];
  deliveryMethod: DeliveryMethod;
  /** False when the shop has no usable WhatsApp number. */
  canBeSent: boolean;
  /** The order's WhatsApp link, once the shopper has pressed send. */
  sentHref: string | undefined;
  /** Empties the cart, offered after sending so the same order isn't sent
      twice. Left out for "Buy now". */
  onClearCart?: () => void;
};

// ── Styles ───────────────────────────────────────────────────

// Below 1024px the wrapper is not a box of its own (contents), so that the bar
// belongs to the whole form and can stay in view all the way down it.
const wrapperStyles =
  "max-lg:contents lg:sticky lg:top-6 lg:row-span-2 lg:rounded-lg lg:bg-surface lg:shadow-sm";

const costsStyles = "max-lg:rounded-lg max-lg:bg-surface max-lg:shadow-sm";
const titleStyles =
  "flex min-h-13 items-center border-b border-border px-4 font-heading text-[1.0625rem] font-extrabold " +
  "tracking-tight sm:px-6 lg:px-5 lg:text-lg";
// A label on the left, an amount on the right.
const rowStyles = "flex items-baseline justify-between gap-4";

// The bar comes last, and reaches both edges of the screen, past the page's own
// margins.
const sendStyles =
  "max-lg:sticky max-lg:order-2 max-lg:bottom-0 max-lg:z-10 max-lg:-mx-4 max-lg:border-t max-lg:border-border " +
  "max-lg:bg-surface max-lg:px-4 max-lg:py-3 sm:max-lg:-mx-6 sm:max-lg:px-6 " +
  "lg:border-t lg:border-border lg:p-5";
const sendButtonStyles =
  "inline-flex min-h-13 items-center justify-center gap-2.5 rounded-lg bg-forest px-5 " +
  "text-base font-bold whitespace-nowrap text-surface transition-colors hover:bg-primary-hover " +
  "sm:max-lg:min-w-72 lg:w-full";

const noNumberStyles = "rounded-lg bg-warning-soft px-4 py-3 text-sm text-warning-strong";
const sentStyles = "mb-3 rounded-lg bg-primary-soft px-4 py-3 text-sm leading-relaxed text-forest";
const textLinkStyles = "font-bold underline underline-offset-4";

export function CheckoutSummary({
  orders,
  deliveryMethod,
  canBeSent,
  sentHref,
  onClearCart,
}: CheckoutSummaryProps) {
  const items = orderLines(orders).map(({ item }) => item);
  const total = formatCedis(cartSubtotal(items));
  const isDelivery = deliveryMethod === "delivery";
  const onlyShop = orders.length === 1 ? orders[0]?.shop : undefined;

  return (
    <div className={wrapperStyles}>
      <section aria-labelledby="summary-title" className={costsStyles}>
        <h2 id="summary-title" className={titleStyles}>Order summary</h2>
        <dl className="space-y-3 px-4 py-5 text-[15px] sm:px-6 lg:px-5">
          <div className={rowStyles}>
            <dt>Items total ({countItems(items)})</dt>
            <dd className="font-semibold whitespace-nowrap">{total}</dd>
          </div>
          <div className={rowStyles}>
            <dt>Delivery fee</dt>
            <dd className="text-right text-muted-foreground">
              {isDelivery ? "Agreed on WhatsApp" : "None for pickup"}
            </dd>
          </div>
          <div className={`${rowStyles} border-t border-border pt-4`}>
            <dt className="font-bold">
              Total
              {isDelivery && (
                <span className="block text-sm font-normal text-muted-foreground">before delivery</span>
              )}
            </dt>
            <dd className="font-heading text-xl font-extrabold whitespace-nowrap">{total}</dd>
          </div>
        </dl>
      </section>

      <div className={sendStyles}>
        {!canBeSent && (
          <p className={noNumberStyles}>
            {onlyShop?.name ?? "Dwadie"} hasn&apos;t added a WhatsApp number yet, so this order can&apos;t be sent.
          </p>
        )}

        {canBeSent && (
          <>
            {/* role="status" stays on the page even when empty, so screen
                readers read the words when they appear. */}
            <div role="status">
              {sentHref !== undefined && (
                <div className={sentStyles}>
                  <p>
                    <strong>Your order is written out in WhatsApp.</strong> Press send there, and{" "}
                    {onlyShop === undefined ? "you will get a reply" : `${onlyShop.name} will reply`} to
                    confirm it. Nothing opened?{" "}
                    <a href={sentHref} target="_blank" rel="noreferrer" className={textLinkStyles}>
                      Open WhatsApp
                    </a>
                  </p>
                  {onClearCart !== undefined && (
                    <p className="mt-1.5">
                      Already sent it?{" "}
                      <button type="button" onClick={onClearCart} className={textLinkStyles}>
                        Clear cart
                      </button>
                    </p>
                  )}
                </div>
              )}
            </div>

            <div className="flex items-center justify-between gap-4">
              <p className="text-[13px] leading-4 text-muted-foreground lg:hidden">
                Total
                <span className="block font-heading text-lg leading-6 font-extrabold whitespace-nowrap text-foreground">
                  {total}
                </span>
              </p>
              <button type="submit" className={sendButtonStyles}>
                <WhatsAppIcon className="size-5.5 shrink-0" /> Confirm order
              </button>
            </div>

            <p className="mt-2 text-center text-xs leading-5 text-muted-foreground lg:mt-3 lg:text-[13px]">
              <span className="max-lg:hidden">Your order opens in WhatsApp for you to send. </span>
              By confirming, you accept the{" "}
              <Link href="/terms" className="font-semibold text-forest underline underline-offset-2">
                Terms of Use
              </Link>
              .
            </p>
          </>
        )}
      </div>
    </div>
  );
}
