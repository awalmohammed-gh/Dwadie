import { WhatsAppIcon } from "@/app/_components/WhatsAppIcon";
import { cartSubtotal } from "@/lib/cart";
import { formatCedis } from "@/lib/format-price";
import type { CartItem } from "@/lib/types";

// The button that sends a Fresh store's order, and what happens after it
// (17.41). It is on the page twice, and one of the two is always hidden: in
// the basket from 1024px, and in the bar at the bottom of smaller screens,
// where the total stands beside it.
//
// The button submits the form around it (FreshCheckout).

type FreshSendOrderProps = {
  place: "basket" | "bar";
  items: CartItem[];
  shopName: string;
  /** False when the shop has no usable WhatsApp number. */
  canBeSent: boolean;
  /** The order's WhatsApp link, once the shopper has pressed send. */
  sentHref?: string;
  /** Empties the basket, offered after sending so the same order isn't sent
      twice. Left out for "Buy now". */
  onClearBasket?: () => void;
};

// ── Styles ───────────────────────────────────────────────────

const placeStyles = {
  basket: "mt-5 hidden lg:block",
  bar: "mx-auto max-w-3xl",
};

const buttonStyles =
  "inline-flex min-h-13 items-center justify-center gap-2.5 rounded-xl bg-store-primary px-5 text-base " +
  "font-bold whitespace-nowrap text-surface transition-colors duration-150 hover:bg-store-primary-hover";
const linkStyles = "font-bold text-store-primary underline underline-offset-4";

export function FreshSendOrder({
  place,
  items,
  shopName,
  canBeSent,
  sentHref,
  onClearBasket,
}: FreshSendOrderProps) {
  const isBar = place === "bar";

  if (!canBeSent) {
    return (
      <p className={`${placeStyles[place]} text-[15px] leading-6`}>
        {shopName} hasn&apos;t added a WhatsApp number yet, so this order can&apos;t be sent.
      </p>
    );
  }

  return (
    <div className={placeStyles[place]}>
      {/* Always on the page, so screen readers read the words when they
          appear. */}
      <div role="status">
        {sentHref !== undefined && (
          <div className="mb-3 rounded-xl bg-store-band p-3.5 text-sm leading-5.5 text-foreground">
            <p>
              <strong className="font-bold">Your order is written out in WhatsApp.</strong> Press send
              there, and {shopName} will reply to confirm it. Nothing opened?{" "}
              <a href={sentHref} target="_blank" rel="noreferrer" className={linkStyles}>
                Open WhatsApp
              </a>
            </p>
            {onClearBasket !== undefined && (
              <p className="mt-2">
                Already sent it?{" "}
                <button type="button" onClick={onClearBasket} className={linkStyles}>
                  Clear your basket
                </button>
              </p>
            )}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between gap-4">
        {isBar && (
          <p className="text-[13px] leading-4 text-muted-foreground">
            Items total
            <span className="block font-heading text-xl leading-6 font-extrabold text-foreground tabular-nums">
              {formatCedis(cartSubtotal(items))}
            </span>
          </p>
        )}
        <button type="submit" className={`${buttonStyles} ${isBar ? "sm:min-w-72" : "w-full"}`}>
          <WhatsAppIcon className="size-5.5 shrink-0" />
          <span>
            Send order<span className={isBar ? "max-sm:sr-only" : ""}> via WhatsApp</span>
          </span>
        </button>
      </div>
    </div>
  );
}
