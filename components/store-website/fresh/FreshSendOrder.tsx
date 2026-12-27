import { WhatsAppIcon } from "@/app/_components/WhatsAppIcon";
import { freshButtonStyles } from "@/components/store-website/fresh/freshStyles";
import { cartSubtotal } from "@/lib/cart";
import { formatCedis } from "@/lib/format-price";
import type { CartItem } from "@/lib/types";

// The button that sends a Fresh store's order (17.41). It is on the page twice, and one of the two is always hidden: in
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
};

// ── Styles ───────────────────────────────────────────────────

const placeStyles = {
  basket: "mt-5 hidden lg:block",
  bar: "mx-auto max-w-3xl",
};

export function FreshSendOrder({
  place,
  items,
  shopName,
  canBeSent,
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
      <div className="flex items-center justify-between gap-4">
        {isBar && (
          <p className="text-[13px] leading-4 text-muted-foreground">
            Items total
            <span className="block font-heading text-xl leading-6 font-extrabold text-foreground tabular-nums">
              {formatCedis(cartSubtotal(items))}
            </span>
          </p>
        )}
        <button type="submit" className={`${freshButtonStyles} ${isBar ? "sm:min-w-72" : "w-full"}`}>
          <WhatsAppIcon className="size-5.5 shrink-0" />
          <span>
            Send order<span className={isBar ? "max-sm:sr-only" : ""}> via WhatsApp</span>
          </span>
        </button>
      </div>
    </div>
  );
}
