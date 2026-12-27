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

// What is being ordered at the marketplace's checkout (17.47), one box per
// vendor: "Order 1 of 3, sold by Kojo's Gadgets". An order from one vendor
// has no number. Each vendor sends and is paid for their own part, so each box
// has its own total. The cart itself stays one list (17.28).
//
// Used inside the checkout's Client Component.

type CheckoutVendorOrdersProps = {
  orders: ShopOrder[];
  /** What the products' options are called. */
  productOptions: OptionsByProduct;
  deliveryMethod: DeliveryMethod;
};

// ── Styles ───────────────────────────────────────────────────

// Two boxes side by side from 640px. A last one without a partner, or the
// only one, takes the whole width.
const listStyles = "grid gap-x-5 gap-y-6 sm:grid-cols-2";
const orderStyles = "flex min-w-0 flex-col sm:last:odd:col-span-2";

const boxStyles = "@container flex flex-1 flex-col rounded-lg border border-input/60";
const deliveryStyles = "border-b border-border px-4 py-3 text-sm leading-5 text-muted-foreground";
// A wide box shows its products in two columns, unless there is only one.
const itemsStyles = "grid content-start gap-4 p-4 @xl:grid-cols-2 @xl:gap-x-8";
const totalStyles =
  "mt-auto flex items-baseline justify-between gap-4 border-t border-border px-4 py-3 text-[15px]";

const photoStyles = "relative grid size-16 shrink-0 place-items-center overflow-hidden rounded-md bg-muted";

export function CheckoutVendorOrders({
  orders,
  productOptions,
  deliveryMethod,
}: CheckoutVendorOrdersProps) {
  const isPickup = deliveryMethod === "pickup";
  const hasSeveralVendors = orders.length > 1;

  return (
    <ul role="list" className={listStyles}>
      {orders.map(({ shop, items }, index) => (
        <li key={shop.slug} className={orderStyles}>
          <div className="mb-2 flex flex-wrap items-baseline justify-between gap-x-4 text-sm">
            {hasSeveralVendors && (
              <p className="font-bold">
                Order {index + 1} of {orders.length}
              </p>
            )}
            <h3 className="text-muted-foreground">
              Sold by <span className="font-semibold text-foreground">{shop.name}</span>
            </h3>
          </div>

          <div className={boxStyles}>
            <p className={deliveryStyles}>
              <span className="block font-semibold text-foreground">
                {isPickup ? `Self pickup, ${shop.location}` : "Doorstep delivery"}
              </span>
              {isPickup ? "Place and time agreed on WhatsApp" : "Fee and time agreed on WhatsApp"}
            </p>

            <ul role="list" className={itemsStyles}>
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

            <p className={totalStyles}>
              Items total
              <strong className="font-extrabold whitespace-nowrap">{formatCedis(cartSubtotal(items))}</strong>
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}

function OrderedItem({ item, optionText }: { item: CartItem; optionText: string }) {
  return (
    <li className="flex gap-3 only:col-span-full">
      <div className={photoStyles}>
        {item.imageSrc !== undefined && (
          <Image src={item.imageSrc} alt="" fill sizes="64px" className="object-cover" />
        )}
        {item.imageSrc === undefined && (
          <ImageOff aria-hidden="true" className="size-5 text-muted-foreground" />
        )}
      </div>

      <div className="min-w-0 flex-1 text-sm leading-5">
        <p className="text-[15px] font-semibold wrap-anywhere">{item.productName}</p>
        {optionText !== "" && <p className="text-muted-foreground">{optionText}</p>}
        <p className="mt-1 flex flex-wrap justify-between gap-x-3">
          <span className="text-muted-foreground">Qty: {item.quantity}</span>
          <span className="font-semibold whitespace-nowrap">{formatCedis(itemTotal(item))}</span>
        </p>
      </div>
    </li>
  );
}
