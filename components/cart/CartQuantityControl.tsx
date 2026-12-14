"use client";

import { useCart } from "@/components/cart/useCart";
import { QuantityControl } from "@/components/storefront/QuantityControl";
import { itemName, largestQuantity } from "@/lib/cart";
import type { CartItem } from "@/lib/types";

// The approved quantity control (10.23) wired to the cart (11.6): minus and
// plus change this item's quantity in the store's cart straight away, from
// 1 to 10. Taking the item out is the remove button's job (11.7).
//
// Screen readers hear which item it counts: "Quantity of Ankara Dress (M)".
//
// Client Component: it changes the cart.

type CartQuantityControlProps = {
  /** The store whose cart this item is in. */
  storeSlug: string;
  item: CartItem;
  /** For layout only (outer spacing). */
  className?: string;
};

export function CartQuantityControl({
  storeSlug,
  item,
  className,
}: CartQuantityControlProps) {
  const cart = useCart(storeSlug);

  return (
    <QuantityControl
      value={item.quantity}
      onChange={(quantity) => cart.setQuantity(item.id, quantity)}
      max={largestQuantity}
      label={`Quantity of ${itemName(item)}`}
      className={className}
    />
  );
}
