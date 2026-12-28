import Image from "next/image";
import { ImageOff } from "lucide-react";
import { cartSubtotal, itemTotal } from "@/lib/cart";
import {
  productKey,
  shortOptionText,
  type DeliveryMethod,
  type OptionsByProduct,
} from "@/lib/checkout";
import { formatCedis } from "@/lib/format-price";
import type { CartItem, ShopOrder } from "@/lib/types";

// What is being ordered at the marketplace's checkout and on its order page
// (17.47, 17.65), one group per vendor: "Order 1 of 3, sold by Kojo's Gadgets".
// Each vendor sends and is paid for their own part, so with several of them
// a group of two items or more has its own total. An order from one vendor has
// no number, and its total is only in the summary. The cart itself stays one list (17.28).
//
// Used inside the checkout's Client Component.

type CheckoutVendorOrdersProps = {
  orders: ShopOrder[];
  /** What the products' options are called. */
  productOptions: OptionsByProduct;
  deliveryMethod: DeliveryMethod;
};

// ── Styles ───────────────────────────────────────────────────

// A thin line between two vendors.
const orderStyles = "border-t border-border pt-5 pb-5 first:border-t-0 first:pt-0 last:pb-0";
const photoStyles =
  "relative grid size-16 shrink-0 place-items-center overflow-hidden rounded-md bg-[#f7f7f5]";

export function CheckoutVendorOrders({
  orders,
  productOptions,
  deliveryMethod,
}: CheckoutVendorOrdersProps) {
  const isPickup = deliveryMethod === "pickup";
  const hasSeveralVendors = orders.length > 1;

  return (
    <ul role="list">
      {orders.map(({ shop, items }, index) => (
        <li key={shop.slug} className={orderStyles}>
          {hasSeveralVendors && (
            <p className="text-[15px] leading-6 font-medium">
              Order {index + 1} of {orders.length}
            </p>
          )}
          <h3 className="font-sans text-sm leading-5 tracking-normal text-muted-foreground">
            Sold by <span className="text-foreground">{shop.name}</span>
            {isPickup && <span className="block">Collect in {shop.location}</span>}
          </h3>

          <ul role="list" className="mt-4 space-y-4">
            {items.map((item) => (
              <OrderedItem
                key={item.id}
                item={item}
                optionText={shortOptionText(
                  productOptions[productKey(shop.slug, item.productSlug)],
                  item.variantName,
                )}
              />
            ))}
          </ul>

          {hasSeveralVendors && items.length > 1 && (
            <p className="mt-4 flex items-baseline justify-between gap-4 text-[15px]">
              Items total
              <strong className="font-semibold whitespace-nowrap">{formatCedis(cartSubtotal(items))}</strong>
            </p>
          )}
        </li>
      ))}
    </ul>
  );
}

function OrderedItem({ item, optionText }: { item: CartItem; optionText: string }) {
  return (
    <li className="flex gap-4">
      <div className={photoStyles}>
        {item.imageSrc !== undefined && (
          <Image src={item.imageSrc} alt="" fill sizes="64px" className="object-cover" />
        )}
        {item.imageSrc === undefined && (
          <ImageOff aria-hidden="true" className="size-5 text-muted-foreground" />
        )}
      </div>

      <div className="flex min-w-0 flex-1 items-start justify-between gap-4 text-sm leading-5">
        <div className="min-w-0 text-muted-foreground">
          <p className="text-[15px] font-medium wrap-anywhere text-foreground">{item.productName}</p>
          {optionText !== "" && <p className="mt-0.5">{optionText}</p>}
          <p className="mt-0.5">Qty: {item.quantity}</p>
        </div>
        <p className="shrink-0 text-[15px] whitespace-nowrap">{formatCedis(itemTotal(item))}</p>
      </div>
    </li>
  );
}
