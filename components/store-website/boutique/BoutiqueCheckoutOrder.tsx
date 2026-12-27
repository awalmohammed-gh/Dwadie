import { useId, type ReactNode } from "react";
import { ProductImage } from "@/components/marketplace/ProductImage";
import { cartSubtotal, itemTotal } from "@/lib/cart";
import { productKey, shortOptionText, type OptionsByProduct } from "@/lib/checkout";
import { formatCedis } from "@/lib/format-price";
import type { ShopOrder } from "@/lib/types";

// What is ordered from a Boutique store (17.54), shown like the pages of its
// lookbook. The words stand beside or under each photo, never on it.
//
//   from 1024px  the first piece is a large photo, the others are smaller
//                ones under it. The total stays below them.
//   smaller      one row of tall photos to swipe. A single piece has its
//                words beside the photo.
//
// Used inside BoutiqueCheckout and the page after it, BoutiqueOrder (18.4), both
// Client Components.

type BoutiqueCheckoutOrderProps = {
  order: ShopOrder;
  /** What the products' options are called. */
  productOptions: OptionsByProduct;
  isDelivery: boolean;
  /** On the heading's right: a link to change the order, or its number. */
  aside: ReactNode;
  /** Below 1024px the checkout has the total in the bar at the bottom of the
      screen. Without that bar, it shows here. */
  hasTotalOnPhones?: boolean;
};

// ── Styles ───────────────────────────────────────────────────

const headerStyles = "flex items-baseline justify-between gap-4";

// Below 1024px: a row that reaches the screen's edges and swipes.
// From 1024px: a list. More pieces than fit the screen scroll inside it, so
// the total never leaves the screen.
const listStyles =
  "-mx-4 mt-2 flex snap-x scroll-px-4 gap-4 overflow-x-auto overscroll-x-contain px-4 " +
  "[scrollbar-width:none] sm:-mx-5 sm:scroll-px-5 sm:px-5 " +
  "lg:mx-0 lg:mt-3 lg:max-h-[calc(100svh-14rem)] lg:flex-col lg:gap-5 lg:overflow-x-hidden " +
  "lg:overflow-y-auto lg:overscroll-auto lg:px-0 lg:[scrollbar-width:thin]";

// The photo, then the words at its foot. Every piece from 1024px, and a
// single piece on phones.
const wordsBeside = "flex items-end gap-4";
const wordsBesideOnDesktop = "w-[56vw] max-w-60 shrink-0 snap-start lg:flex lg:w-auto lg:max-w-none lg:items-end";

const photoStyles = "shrink-0 rounded-sm bg-surface/60";
const singlePhoto = "aspect-[4/5]! w-[42vw]! max-w-52 lg:h-[clamp(18rem,58svh,36rem)] lg:w-auto! lg:max-w-[70%]";
const leadPhoto = "aspect-[4/5]! lg:w-auto! lg:max-w-[70%]";
const smallPhoto = "aspect-[4/5]! lg:w-18!";
// The first photo leaves room for the others under it.
const leadHeightOfTwo = "lg:h-[clamp(15rem,46svh,30rem)]";
const leadHeightOfMore = "lg:h-[clamp(14rem,34svh,26rem)]";

const wordsStyles = "min-w-0 flex-1 max-lg:pt-3 lg:pb-1 lg:pl-5";
const nameStyles = "font-heading text-lg leading-6 wrap-break-word text-foreground";
const leadNameStyles = `${nameStyles} lg:text-2xl lg:leading-7`;
const detailStyles = "mt-1 text-[15px] leading-6 text-foreground/80";
const priceStyles = "mt-1 text-[15px] leading-6 font-medium text-foreground tabular-nums";

const totalStyles =
  "mt-4 flex items-baseline justify-between gap-4 lg:mt-6 lg:border-t lg:border-foreground/70 lg:pt-4";

export function BoutiqueCheckoutOrder({
  order,
  productOptions,
  isDelivery,
  aside,
  hasTotalOnPhones = false,
}: BoutiqueCheckoutOrderProps) {
  const { shop, items } = order;
  const isSinglePiece = items.length === 1;
  // Its own name, because Next.js keeps the page before this one hidden.
  const headingId = useId();
  const totalPlace = hasTotalOnPhones ? "" : "max-lg:hidden";

  /** The photo's size, by the piece's place in the list. */
  function photoSizeOf(index: number): string {
    if (isSinglePiece) {
      return singlePhoto;
    }
    if (index > 0) {
      return smallPhoto;
    }
    return `${leadPhoto} ${items.length === 2 ? leadHeightOfTwo : leadHeightOfMore}`;
  }

  return (
    <section aria-labelledby={headingId}>
      <div className={headerStyles}>
        <h2 id={headingId} className="font-heading text-xl leading-tight">
          Your order
        </h2>
        {aside}
      </div>

      <ul role="list" className={listStyles}>
        {items.map((item, index) => {
          const optionText = shortOptionText(
            productOptions[productKey(shop.slug, item.productSlug)],
            item.variantName,
          );
          const details = [optionText, `Qty: ${item.quantity}`].filter((words) => words !== "");
          return (
            <li key={item.id} className={isSinglePiece ? wordsBeside : wordsBesideOnDesktop}>
              <ProductImage
                src={item.imageSrc}
                alt=""
                sizes={index === 0 ? "(min-width: 1024px) 460px, 56vw" : "(min-width: 1024px) 72px, 56vw"}
                className={`${photoStyles} ${photoSizeOf(index)}`}
              />
              <div className={wordsStyles}>
                <p className={index === 0 ? leadNameStyles : nameStyles}>{item.productName}</p>
                <p className={detailStyles}>{details.join(" • ")}</p>
                <p className={priceStyles}>{formatCedis(itemTotal(item))}</p>
              </div>
            </li>
          );
        })}
      </ul>

      <div className={totalStyles}>
        <p className="text-[15px] leading-6">
          <span className={totalPlace}>Items total</span>
          <span className="block text-sm leading-5 text-foreground/75">
            {isDelivery ? "The shop confirms the delivery fee" : "No delivery fee"}
          </span>
        </p>
        <p className={`font-heading text-[1.75rem] tabular-nums ${totalPlace}`}>
          {formatCedis(cartSubtotal(items))}
        </p>
      </div>
    </section>
  );
}
