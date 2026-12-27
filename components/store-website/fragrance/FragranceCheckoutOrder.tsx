"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { ProductImage } from "@/components/marketplace/ProductImage";
import { cartSubtotal, itemTotal } from "@/lib/cart";
import {
  productKey,
  shortOptionText,
  type DeliveryMethod,
  type OptionsByProduct,
} from "@/lib/checkout";
import { formatCedis } from "@/lib/format-price";
import type { ShopOrder } from "@/lib/types";

// The dark side of a Fragrance store's checkout: the bottles being ordered and
// what they cost. On phones it is one row that opens, so the form is close to
// the top; from 1024px it is always open and stays in view.
//
// Client Component: it remembers whether the row is open.

type FragranceCheckoutOrderProps = {
  order: ShopOrder;
  /** What the products' options are called. */
  productOptions: OptionsByProduct;
  deliveryMethod: DeliveryMethod;
};

// ── Styles ───────────────────────────────────────────────────

// The words start where the header's do: 1320px centred, with its padding.
const sideStyles =
  "bg-store-primary text-surface lg:pr-12 lg:pl-8 xl:pr-16 " +
  "xl:pl-[max(3rem,calc((100vw-82.5rem)/2+3rem))]";
const stickyStyles = "lg:sticky lg:top-0 lg:py-14";

const openButtonStyles =
  "flex min-h-15 w-full items-center gap-2 px-4 text-left text-base font-medium sm:px-5 " +
  "focus-visible:-outline-offset-2 focus-visible:outline-surface lg:hidden";
const headingStyles = "font-heading text-[1.75rem] leading-tight font-medium max-lg:hidden";

const contentStyles = "px-4 pb-7 sm:px-5 lg:mt-7 lg:px-0 lg:pb-0";
const itemStyles = "flex items-center gap-4 border-b border-surface/15 py-4 first:pt-0";
const rowStyles = "flex items-baseline justify-between gap-4";
const quietStyles = "text-surface/75";

export function FragranceCheckoutOrder({
  order,
  productOptions,
  deliveryMethod,
}: FragranceCheckoutOrderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { shop, items } = order;
  const total = formatCedis(cartSubtotal(items));

  return (
    <section aria-label="Your order" className={sideStyles}>
      <div className={stickyStyles}>
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls="checkout-order"
          onClick={() => setIsOpen(!isOpen)}
          className={openButtonStyles}
        >
          {isOpen ? "Hide your order" : "Show your order"}
          <ChevronDown
            aria-hidden="true"
            className={`size-5 transition-transform ${isOpen ? "rotate-180" : ""}`}
          />
          <span className="ml-auto text-lg font-semibold tabular-nums">{total}</span>
        </button>

        <h2 className={headingStyles}>Your order</h2>

        <div
          id="checkout-order"
          className={isOpen ? contentStyles : `${contentStyles} max-lg:hidden`}
        >
          <ul role="list">
            {items.map((item) => {
              const optionText = shortOptionText(
                productOptions[productKey(shop.slug, item.productSlug)],
                item.variantName,
              );
              return (
                <li key={item.id} className={itemStyles}>
                  <ProductImage
                    src={item.imageSrc}
                    alt=""
                    sizes="88px"
                    className="size-18! shrink-0 rounded-control lg:size-22!"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="font-heading text-lg leading-6 font-medium">
                      {item.productName}
                    </p>
                    <p className={`mt-0.5 text-[15px] leading-6 ${quietStyles}`}>
                      {optionText !== "" && `${optionText}, `}Qty {item.quantity}
                    </p>
                  </div>
                  <p className="shrink-0 text-base font-medium tabular-nums">
                    {formatCedis(itemTotal(item))}
                  </p>
                </li>
              );
            })}
          </ul>

          <dl className="mt-5 space-y-3 text-base">
            <div className={rowStyles}>
              <dt className={quietStyles}>Delivery fee</dt>
              <dd>{deliveryMethod === "delivery" ? "Confirmed by the store" : "None for pickup"}</dd>
            </div>
            <div className={`${rowStyles} text-xl font-semibold`}>
              <dt className="font-heading">Items total</dt>
              <dd className="tabular-nums">{total}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
