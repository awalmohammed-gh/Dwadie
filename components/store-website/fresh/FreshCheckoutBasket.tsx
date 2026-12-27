import type { ReactNode, Ref } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { CartQuantityControl } from "@/components/cart/CartQuantityControl";
import { CartRemoveButton } from "@/components/cart/CartRemoveButton";
import { ProductImage } from "@/components/marketplace/ProductImage";
import { cartSubtotal, countItems, itemTotal } from "@/lib/cart";
import { productKey, shortOptionText, type OptionsByProduct } from "@/lib/checkout";
import { formatCedis } from "@/lib/format-price";
import type { ShopOrder } from "@/lib/types";

// The basket at a Fresh store's checkout (17.41). Amounts are changed and
// items removed right here, which changes the store's cart as well. "Buy now"
// orders one product at the amount chosen on its page, so there it only shows.
//
// Used inside FreshCheckout, a Client Component.

type FreshCheckoutBasketProps = {
  /** Where the keyboard goes after an item is removed. */
  headingRef: Ref<HTMLHeadingElement>;
  order: ShopOrder;
  /** What the products' options are called. */
  productOptions: OptionsByProduct;
  isDelivery: boolean;
  /** False for "Buy now". */
  canBeChanged: boolean;
  /** Runs with the item's name after it is removed. */
  onRemoved: (name: string) => void;
  /** Under the total: the button that sends the order. */
  children: ReactNode;
  /** For layout only (its place on the page). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

const cardStyles = "min-w-0 rounded-2xl border border-store-primary/15 bg-store-band/45 px-4 py-5 sm:px-6";

// About four items are in view beside the form; more of them scroll. relative
// keeps the hidden words of the rows inside the list.
const listStyles =
  "relative mt-3 divide-y divide-store-primary/12 lg:-mr-3 lg:max-h-[25rem] lg:overflow-y-auto lg:pr-3";
const photoStyles = "size-16! shrink-0 rounded-xl border border-store-primary/12";

const addMoreStyles =
  "mt-1 inline-flex min-h-11 items-center gap-1.5 rounded-control text-[15px] font-bold text-store-accent hover:underline";

const totalsStyles = "mt-3 space-y-2 border-t border-store-primary/12 pt-4 text-[15px]";
const rowStyles = "flex items-baseline justify-between gap-4";

export function FreshCheckoutBasket({
  headingRef,
  order,
  productOptions,
  isDelivery,
  canBeChanged,
  onRemoved,
  children,
  className = "",
}: FreshCheckoutBasketProps) {
  const { shop, items } = order;
  const count = countItems(items);

  return (
    <section aria-labelledby="checkout-basket" className={`${cardStyles} ${className}`}>
      <div className={rowStyles}>
        <h2
          id="checkout-basket"
          ref={headingRef}
          tabIndex={-1}
          className="font-heading text-lg font-bold text-foreground focus:outline-none lg:text-xl"
        >
          Your basket
        </h2>
        <p className="text-sm text-muted-foreground">{count === 1 ? "1 item" : `${count} items`}</p>
      </div>

      <ul role="list" className={listStyles}>
        {items.map((item) => {
          const optionText = shortOptionText(
            productOptions[productKey(shop.slug, item.productSlug)],
            item.variantName,
          );
          return (
            <li key={item.id} className="flex gap-3.5 py-3.5">
              <ProductImage src={item.imageSrc} alt="" sizes="64px" className={photoStyles} />
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-3">
                  <p className="min-w-0 text-[15px] leading-5 font-semibold text-foreground">
                    {item.productName}
                    {optionText !== "" && (
                      <span className="block text-sm font-normal text-muted-foreground">{optionText}</span>
                    )}
                  </p>
                  <p className="shrink-0 text-[15px] leading-5 font-bold tabular-nums">
                    {formatCedis(itemTotal(item))}
                  </p>
                </div>

                {canBeChanged && (
                  <div className="mt-2 flex items-center gap-1.5">
                    <CartQuantityControl storeSlug={shop.slug} item={item} />
                    <CartRemoveButton
                      storeSlug={shop.slug}
                      item={item}
                      place="basket"
                      onRemoved={onRemoved}
                    />
                  </div>
                )}
                {!canBeChanged && (
                  <p className="mt-1 text-sm text-muted-foreground">Quantity {item.quantity}</p>
                )}
              </div>
            </li>
          );
        })}
      </ul>

      {canBeChanged && (
        <Link href={`${shop.href}/shop`} className={addMoreStyles}>
          <Plus aria-hidden="true" className="size-4.5" />
          Add more items
        </Link>
      )}

      <dl className={totalsStyles}>
        <div className={rowStyles}>
          <dt className="text-foreground/80">Delivery fee</dt>
          <dd>{isDelivery ? "Agreed on WhatsApp" : "None for pickup"}</dd>
        </div>
        <div className={`${rowStyles} font-heading text-lg font-extrabold`}>
          <dt>Items total</dt>
          <dd className="tabular-nums">{formatCedis(cartSubtotal(items))}</dd>
        </div>
      </dl>

      {children}

      <p className="mt-3 text-sm leading-5.5 text-foreground/80">
        Nothing is paid here. {shop.name} confirms the order, then you agree on payment in the chat.
      </p>
    </section>
  );
}
