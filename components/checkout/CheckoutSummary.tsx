import Link from "next/link";
import { WhatsAppIcon } from "@/app/_components/WhatsAppIcon";
import { summaryPanelStyles } from "@/components/checkout/CheckoutSection";
import { cartSubtotal, countItems, orderLines } from "@/lib/cart";
import type { DeliveryMethod } from "@/lib/checkout";
import { formatCedis } from "@/lib/format-price";
import type { ShopOrder } from "@/lib/types";

// "Order summary" at the marketplace's checkout (17.26, redesigned in 17.47):
// what the order costs, and the button that sends it.
//
//   from 1024px     one panel beside the details, which stays in view
//   smaller screens a panel after the details, and a bar with the total and
//                   the button that stays at the bottom of the screen
//
// The button submits the form around it. The checkout checks the details and
// opens WhatsApp.

type CheckoutSummaryProps = {
  orders: ShopOrder[];
  deliveryMethod: DeliveryMethod;
  /** False when the shop has no usable WhatsApp number. */
  canBeSent: boolean;
};

// ── Styles ───────────────────────────────────────────────────

// Below 1024px the wrapper is not a box of its own (contents), so that the bar
// belongs to the whole form and can stay in view all the way down it.
const wrapperStyles = "max-lg:contents lg:sticky lg:top-6 lg:row-span-2 lg:rounded-md lg:bg-[#f7f7f5] lg:p-6";

const costsStyles = `${summaryPanelStyles} max-lg:p-5`;
// A label on the left, an amount on the right.
const rowStyles = "flex items-baseline justify-between gap-4";

// The bar comes last, and reaches both edges of the screen, past the page's own
// margins.
const sendStyles =
  "max-lg:sticky max-lg:order-2 max-lg:bottom-0 max-lg:z-10 max-lg:-mx-4 max-lg:border-t max-lg:border-border " +
  "max-lg:bg-surface max-lg:px-4 max-lg:py-3 sm:max-lg:-mx-6 sm:max-lg:px-6 " +
  "lg:mt-6";
const sendButtonStyles =
  "inline-flex min-h-13 items-center justify-center gap-2.5 rounded-md bg-forest px-5 " +
  "text-base font-semibold whitespace-nowrap text-surface transition-colors hover:bg-primary-hover " +
  "max-[359px]:px-4 sm:max-lg:min-w-72 lg:w-full";

const noNumberStyles = "rounded-md bg-warning-soft px-4 py-3 text-sm text-warning-strong";

export function CheckoutSummary({
  orders,
  deliveryMethod,
  canBeSent,
}: CheckoutSummaryProps) {
  const items = orderLines(orders).map(({ item }) => item);
  const total = formatCedis(cartSubtotal(items));
  const isDelivery = deliveryMethod === "delivery";
  const onlyShop = orders.length === 1 ? orders[0]?.shop : undefined;

  return (
    <div className={wrapperStyles}>
      <section aria-labelledby="summary-title" className={costsStyles}>
        <h2 id="summary-title" className="font-heading text-lg font-semibold">Order summary</h2>
        <dl className="mt-4 space-y-3 text-[15px]">
          <div className={rowStyles}>
            <dt>Items total ({countItems(items)})</dt>
            <dd className="whitespace-nowrap">{total}</dd>
          </div>
          <div className={rowStyles}>
            <dt>Delivery fee</dt>
            <dd className="text-right text-muted-foreground">
              {isDelivery ? "Agreed on WhatsApp" : "None for pickup"}
            </dd>
          </div>
          <div className={`${rowStyles} border-t border-border pt-4`}>
            <dt className="font-semibold">
              Total
              {isDelivery && (
                <span className="block text-sm font-normal text-muted-foreground">before delivery</span>
              )}
            </dt>
            <dd className="text-xl font-bold whitespace-nowrap">{total}</dd>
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
            <div className="flex items-center justify-between gap-4">
              <p className="text-[13px] leading-4 text-muted-foreground lg:hidden">
                Total
                <span className="block text-lg leading-6 font-bold whitespace-nowrap text-foreground">
                  {total}
                </span>
              </p>
              <button type="submit" className={sendButtonStyles}>
                {/* No room for the icon beside a large total on the smallest phones. */}
                <WhatsAppIcon className="size-5.5 shrink-0 max-[359px]:hidden" /> Confirm order
              </button>
            </div>

            <p className="mt-2 text-xs leading-5 text-muted-foreground lg:mt-3 lg:text-[13px]">
              <span className="max-lg:hidden">Your order opens in WhatsApp for you to send. </span>
              By confirming, you accept the{" "}
              <Link href="/terms" className="text-forest underline underline-offset-2">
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
