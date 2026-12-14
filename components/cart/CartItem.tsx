import { CartItemInformation } from "@/components/cart/CartItemInformation";
import { CartItemSubtotal } from "@/components/cart/CartItemSubtotal";
import { CartQuantityControl } from "@/components/cart/CartQuantityControl";
import { CartRemoveButton } from "@/components/cart/CartRemoveButton";
import { CartThumbnail } from "@/components/cart/CartThumbnail";
import { itemTotal } from "@/lib/cart";
import type { CartItem as CartItemData } from "@/lib/types";

// One item in the cart (11.9): a white row of the approved cart parts.
//
//   phones        photo | name, option, price
//                       | quantity, remove ......... item total
//
//   from 640px    photo | name, option, price | quantity, remove | total
//
// A list item: CartItemList (11.10) puts these in its list.
//
// No state of its own. The quantity and remove buttons are Client
// Components that change the cart; the cart page passes in onRemoved.

type CartItemProps = {
  /** The store whose cart this item is in. */
  storeSlug: string;
  item: CartItemData;
  /** The product's page, when it is still in the store. */
  href?: string;
  /** The chosen option in words, e.g. "Size: M". Empty for none. */
  optionText: string;
  /** Called after the item is removed, with its name (11.7). */
  onRemoved?: (name: string) => void;
};

// ── Styles ───────────────────────────────────────────────────

// White row, 20px above and below, the photo 16px from the rest.
const rowStyles = "flex gap-4 bg-surface py-5";

// Everything beside the photo: stacked on phones; from 640px the
// information on the left and the controls and total on the right.
const bodyStyles =
  "flex min-w-0 flex-1 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6";

// The information takes the room that is left.
const informationStyles = "min-w-0 flex-1";

// The quantity, remove button and total: one row; on phones the total
// sits at the far right, from 640px right after the buttons.
const actionsRow = "flex items-center justify-between gap-4 sm:justify-end sm:gap-6";

// The quantity control and the remove button, 4px apart.
const buttonsStyles = "flex items-center gap-1";

// The total lines up on the right, at least 80px wide so totals in a
// list line up under each other from 640px.
const totalStyles = "text-right sm:min-w-20";

export function CartItem({
  storeSlug,
  item,
  href,
  optionText,
  onRemoved,
}: CartItemProps) {
  return (
    <li className={rowStyles}>
      <CartThumbnail src={item.imageSrc} />

      <div className={bodyStyles}>
        <CartItemInformation
          name={item.productName}
          href={href}
          optionText={optionText}
          unitPrice={item.unitPrice}
          className={informationStyles}
        />

        <div className={actionsRow}>
          <div className={buttonsStyles}>
            <CartQuantityControl storeSlug={storeSlug} item={item} />
            <CartRemoveButton storeSlug={storeSlug} item={item} onRemoved={onRemoved} />
          </div>
          <CartItemSubtotal amount={itemTotal(item)} className={totalStyles} />
        </div>
      </div>
    </li>
  );
}
