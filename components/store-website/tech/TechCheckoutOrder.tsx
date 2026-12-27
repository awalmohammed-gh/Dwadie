"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { ProductImage } from "@/components/marketplace/ProductImage";
import { cartSubtotal, countItems, itemTotal } from "@/lib/cart";
import { productKey, shortOptionText, type OptionsByProduct } from "@/lib/checkout";
import { formatCedis } from "@/lib/format-price";
import type { ShopOrder } from "@/lib/types";

// The order at a Tech store's checkout (17.46) and on the page after it (18.4),
// on the store's dark colour. From 1024px it is a panel that stays in view beside the steps. Below that it
// is a bar with the total, and a tap opens the products under it.
//
// Client Component: it remembers whether it is open.

type TechCheckoutOrderProps = {
  order: ShopOrder;
  /** What the products' options are called. */
  productOptions: OptionsByProduct;
  isDelivery: boolean;
  /** The cart, to change what is ordered. Left out for "Buy now". */
  cartHref?: string;
  /** Below 1024px: the products show without a tap. */
  startsOpen?: boolean;
  /** For layout only (its place on the page). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

const panelStyles = "min-w-0 overflow-hidden rounded-xl bg-store-primary text-surface";

const barStyles =
  "flex min-h-14 w-full items-center gap-2.5 px-4 text-left text-[15px] font-semibold sm:px-6 lg:hidden " +
  "focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-surface";
const bodyStyles = "px-4 pb-5 sm:px-6 lg:p-6";

// Four products at most are in view beside the steps; more of them scroll.
const listStyles = "relative space-y-4 py-4 lg:-mr-3 lg:max-h-[22rem] lg:overflow-y-auto lg:pr-3";
const photoStyles = "size-14! shrink-0 rounded-lg";

const rowStyles = "flex items-baseline justify-between gap-4";
const quietStyles = "text-surface/80";
const linkStyles =
  "inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4 " +
  "hover:no-underline focus-visible:outline-surface";

export function TechCheckoutOrder({
  order,
  productOptions,
  isDelivery,
  cartHref,
  startsOpen = false,
  className = "",
}: TechCheckoutOrderProps) {
  const [isOpen, setIsOpen] = useState(startsOpen);
  // Its own name, because Next.js keeps the page before this one hidden.
  const orderId = useId();
  const { shop, items } = order;
  const count = countItems(items);
  const total = formatCedis(cartSubtotal(items));

  return (
    <section aria-label="Your order" className={`${panelStyles} ${className}`}>
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={orderId}
        onClick={() => setIsOpen(!isOpen)}
        className={barStyles}
      >
        <ChevronDown aria-hidden="true" className={`size-5 shrink-0 ${isOpen ? "rotate-180" : ""}`} />
        <span className="min-w-0 flex-1">
          Your order, {count === 1 ? "1 item" : `${count} items`}
        </span>
        <span className="font-heading text-lg font-extrabold tabular-nums">{total}</span>
      </button>

      <div id={orderId} className={`${bodyStyles} ${isOpen ? "" : "max-lg:hidden"}`}>
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-heading text-lg font-bold max-lg:sr-only">Your order</h2>
          {cartHref !== undefined && (
            <Link href={cartHref} className={linkStyles}>
              Edit cart
            </Link>
          )}
        </div>

        <ul role="list" className={listStyles}>
          {items.map((item) => {
            const optionText = shortOptionText(
              productOptions[productKey(shop.slug, item.productSlug)],
              item.variantName,
            );
            return (
              <li key={item.id} className="flex items-center gap-3.5">
                <ProductImage src={item.imageSrc} alt="" sizes="56px" className={photoStyles} />
                <div className="min-w-0 flex-1 text-[15px] leading-5">
                  <p className="font-semibold">{item.productName}</p>
                  <p className={`mt-0.5 text-sm ${quietStyles}`}>
                    {optionText !== "" && `${optionText}, `}
                    {item.quantity} x {formatCedis(item.unitPrice)}
                  </p>
                </div>
                <p className="shrink-0 text-[15px] font-semibold tabular-nums">
                  {formatCedis(itemTotal(item))}
                </p>
              </li>
            );
          })}
        </ul>

        <dl className="space-y-2 border-t border-surface/25 pt-4 text-[15px]">
          <div className={rowStyles}>
            <dt className={quietStyles}>Delivery fee</dt>
            <dd>{isDelivery ? "Agreed on WhatsApp" : "None for pickup"}</dd>
          </div>
          <div className={`${rowStyles} font-heading text-lg font-extrabold`}>
            <dt>Items total</dt>
            <dd className="tabular-nums">{total}</dd>
          </div>
        </dl>
        <p className={`mt-4 text-sm leading-5.5 ${quietStyles}`}>
          Nothing is paid here. {shop.name} confirms the order, then you agree on payment in the chat.
        </p>
      </div>
    </section>
  );
}
