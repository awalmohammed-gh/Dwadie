import { WhatsAppIcon } from "@/app/_components/WhatsAppIcon";
import {
  artisanButtonStyles,
  artisanCardSides,
  artisanDots,
} from "@/components/store-website/artisan/artisanStyles";
import { cartSubtotal } from "@/lib/cart";
import { formatCedis } from "@/lib/format-price";
import type { CartItem } from "@/lib/types";

// The foot of an Artisan store's order card (17.55): the total and the button
// that sends the order. Below 1024px it stays at the bottom of the screen.
//
// The button submits the form around it (ArtisanCheckout).

type ArtisanSendOrderProps = {
  items: CartItem[];
  shopName: string;
  isDelivery: boolean;
  /** False when the shop has no usable WhatsApp number. */
  canBeSent: boolean;
};

// ── Styles ───────────────────────────────────────────────────

const footStyles =
  `mt-10 border-t-2 bg-surface pt-3 lg:mt-12 lg:pt-7 lg:pb-12 ${artisanDots} ${artisanCardSides} ` +
  "max-lg:sticky max-lg:bottom-0 max-lg:z-20 max-lg:pb-[max(0.75rem,env(safe-area-inset-bottom))]";

const rowStyles = "flex items-center justify-between gap-4";
const totalStyles = "block font-heading text-[22px] leading-7 text-foreground tabular-nums lg:mt-1 lg:text-[32px] lg:leading-9";

export function ArtisanSendOrder({
  items,
  shopName,
  isDelivery,
  canBeSent,
}: ArtisanSendOrderProps) {
  if (!canBeSent) {
    return (
      <p className={`mt-10 pb-10 text-[15px] leading-6 ${artisanCardSides}`}>
        {shopName} hasn&apos;t added a WhatsApp number yet, so this order can&apos;t be sent.
      </p>
    );
  }

  return (
    <div className={footStyles}>
      <div className={rowStyles}>
        <p className="text-sm leading-4 text-foreground/75 lg:text-[15px] lg:leading-5">
          Items total
          <span className={totalStyles}>{formatCedis(cartSubtotal(items))}</span>
        </p>
        <button type="submit" className={artisanButtonStyles}>
          <WhatsAppIcon className="size-5.5 shrink-0" />
          <span>
            Send order<span className="max-sm:sr-only"> via WhatsApp</span>
          </span>
        </button>
      </div>
      <p className="mt-5 text-[15px] leading-6 text-pretty text-foreground/75 max-lg:hidden">
        Nothing is paid here. You agree {isDelivery && "the delivery fee and "}payment with {shopName}{" "}
        on WhatsApp.
      </p>
    </div>
  );
}
