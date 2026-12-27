import { WhatsAppIcon } from "@/app/_components/WhatsAppIcon";
import { boutiqueButtonStyles } from "@/components/store-website/boutique/boutiqueStyles";
import { cartSubtotal } from "@/lib/cart";
import { formatCedis } from "@/lib/format-price";
import type { CartItem } from "@/lib/types";

// The end of a Boutique store's checkout form (17.54): the button that sends
// the order. Below 1024px it stays at the bottom of the screen with the total.
// From 1024px the total is under the photos.
//
// The button submits the form around it (BoutiqueCheckout).

type BoutiqueSendOrderProps = {
  items: CartItem[];
  shopName: string;
  /** False when the shop has no usable WhatsApp number. */
  canBeSent: boolean;
};

// ── Styles ───────────────────────────────────────────────────

const barStyles =
  "mt-10 max-lg:sticky max-lg:bottom-0 max-lg:z-20 max-lg:-mx-4 max-lg:border-t " +
  "max-lg:border-foreground/70 max-lg:bg-store-page max-lg:px-4 max-lg:pt-3 " +
  "max-lg:pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:max-lg:-mx-5 sm:max-lg:px-5";

const sendButtonStyles = `${boutiqueButtonStyles} min-h-13! px-6! text-base! sm:max-lg:min-w-72 lg:w-full`;

export function BoutiqueSendOrder({
  items,
  shopName,
  canBeSent,
}: BoutiqueSendOrderProps) {
  if (!canBeSent) {
    return (
      <p className="mt-10 pb-10 text-[15px] leading-6 lg:pb-0">
        {shopName} hasn&apos;t added a WhatsApp number yet, so this order can&apos;t be sent.
      </p>
    );
  }

  return (
    <div className={barStyles}>
      <div className="flex items-center justify-between gap-4">
        <p className="text-[13px] leading-4 text-foreground/75 lg:hidden">
          Items total
          <span className="block font-heading text-xl leading-6 text-foreground tabular-nums">
            {formatCedis(cartSubtotal(items))}
          </span>
        </p>
        <button type="submit" className={sendButtonStyles}>
          <WhatsAppIcon className="size-5.5 shrink-0" />
          <span>
            Send order<span className="max-sm:sr-only"> via WhatsApp</span>
          </span>
        </button>
      </div>
      <p className="mt-3 text-sm leading-6 text-foreground/75 max-lg:hidden">
        Nothing is paid here. You agree payment with {shopName} on WhatsApp.
      </p>
    </div>
  );
}
