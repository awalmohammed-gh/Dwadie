"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Trash2, Truck } from "lucide-react";
import { CartQuantityControl } from "@/components/cart/CartQuantityControl";
import { CartRemoveButton } from "@/components/cart/CartRemoveButton";
import { useCart, useCartRestored } from "@/components/cart/useCart";
import { ProductImage } from "@/components/marketplace/ProductImage";
import { BeautyProductRow } from "@/components/store-website/beauty/BeautyProductRow";
import { FragranceProductRow } from "@/components/store-website/fragrance/FragranceProductRow";
import { BeautySectionHeader } from "@/components/store-website/beauty/BeautySectionHeader";
import {
  beautyArrowStyles,
  beautyButtonStyles,
  beautyContentSpacing,
  beautyPageHeadingStyles,
  beautyTextLinkStyles,
} from "@/components/store-website/beauty/beautyStyles";
import { beautyWords } from "@/components/store-website/beauty/beautyWords";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Spinner } from "@/components/ui/Spinner";
import { itemTotal } from "@/lib/cart";
import { formatCedis } from "@/lib/format-price";
import { nameWithoutSize, productUnit } from "@/lib/store-catalog";
import { storeCheckoutHref, storeShopHref } from "@/lib/store-website";
import { cartOptionText, storefrontHref, storefrontProductHref } from "@/lib/storefront";
import type { CartItem, StorefrontStore, StoreProductCard, StoreWebsite, VendorProduct } from "@/lib/types";

// The shopping bag of a Beauty (17.35) or Fragrance store: what is in it on the left, what
// it costs and the way to the checkout on the right, then products that are
// not in it yet.
//
// Only this store's items are here (CA1). The shopper's details are asked for
// at the checkout, not here.
//
// Client Component: it reads and changes the bag.

type BeautyBagProps = {
  store: StorefrontStore;
  /** Whose product cards the row under the bag shows. */
  templateId: "beauty" | "fragrance";
  /** What the store sells, for the headings (beautyWords). */
  businessType: StoreWebsite["businessType"];
  /** The store's products, to name an item's options and size. */
  products: VendorProduct[];
  /** The same products as cards, for the row under the bag. */
  cards: StoreProductCard[];
};

const mostSuggestions = 4;

// ── Styles ───────────────────────────────────────────────────

const layoutStyles =
  "mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_23rem] lg:items-start lg:gap-10 xl:gap-14";

// The columns' names and each item share these columns from 768px.
const columnsStyles = "md:grid-cols-[minmax(0,1fr)_11.5rem_7rem] md:gap-x-6";
const columnNamesStyles =
  `hidden border-b border-store-primary/20 pb-3 text-sm font-medium text-muted-foreground md:grid ` +
  columnsStyles;

// Phones: the photo beside the words, the quantity and total under them.
const itemStyles =
  "grid grid-cols-[1fr_auto] items-center gap-y-4 border-b border-store-primary/15 py-6 " +
  columnsStyles;
const productStyles = "flex min-w-0 items-center gap-4 max-md:col-span-full lg:gap-5";
const photoStyles = "size-22! shrink-0 rounded-xl lg:size-26!";
const nameStyles =
  "font-heading text-lg leading-[1.3] font-semibold text-foreground underline-offset-4";
const smallTextStyles = "text-[15px] leading-6 text-muted-foreground";
const totalStyles = "text-right text-lg font-semibold tabular-nums";

const underListStyles = "mt-3 flex flex-wrap items-center justify-between gap-x-6";
const clearStyles =
  "inline-flex min-h-11 items-center gap-2 rounded-sm text-[15px] text-muted-foreground " +
  "underline-offset-[6px] hover:text-error hover:underline";

const summaryStyles = "rounded-xl bg-store-band p-6 lg:sticky lg:top-28 lg:p-8";
const summaryRowStyles = "flex items-baseline justify-between gap-4";

const emptyStyles = "max-w-[34rem] py-10 lg:py-14";

export function BeautyBag({
  store,
  templateId,
  businessType,
  products,
  cards,
}: BeautyBagProps) {
  const ProductRow = templateId === "fragrance" ? FragranceProductRow : BeautyProductRow;
  const cart = useCart(store.slug);
  const isRestored = useCartRestored();
  const headingRef = useRef<HTMLHeadingElement>(null);

  // What screen readers are told after something is taken out.
  const [announcement, setAnnouncement] = useState("");

  const words = beautyWords(businessType);
  const isEmpty = cart.items.length === 0;
  const itemsText = cart.itemCount === 1 ? "1 item" : `${cart.itemCount} items`;

  const suggestions = cards
    .filter((card) => !card.outOfStock)
    .filter((card) => cart.items.every((item) => item.productSlug !== card.slug))
    .slice(0, mostSuggestions);

  // The pressed button is gone with its item, so the focus moves to the
  // heading instead of being lost.
  function sayAndFocusHeading(message: string) {
    setAnnouncement(message);
    headingRef.current?.focus();
  }

  function clearBag() {
    cart.clearCart();
    sayAndFocusHeading("Your shopping bag is now empty.");
  }

  return (
    <>
      <Breadcrumbs
        items={[{ label: "Home", href: storefrontHref(store) }]}
        current="Shopping bag"
        className="py-5 lg:py-6"
      />

      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <h1
          ref={headingRef}
          tabIndex={-1}
          className={`${beautyPageHeadingStyles} focus:outline-none`}
        >
          Shopping bag
        </h1>
        {isRestored && !isEmpty && (
          <p className="text-base text-muted-foreground">{itemsText}</p>
        )}
      </div>

      {!isRestored && (
        <div className="flex justify-center py-24">
          <Spinner label="Loading your bag" />
        </div>
      )}

      {isRestored && isEmpty && (
        <div className={emptyStyles}>
          <p className="text-lg leading-8 text-foreground/85">
            There is nothing in it yet. Have a look around and add what you like: your bag is kept
            on this device.
          </p>
          <Link href={storeShopHref(store)} className={`${beautyButtonStyles} mt-6`}>
            Shop all products
            <ArrowRight aria-hidden="true" className={beautyArrowStyles} />
          </Link>
        </div>
      )}

      {isRestored && !isEmpty && (
        <div className={layoutStyles}>
          <section aria-label="In your bag">
            <div aria-hidden="true" className={columnNamesStyles}>
              <span>Product</span>
              <span>Quantity</span>
              <span className="text-right">Total</span>
            </div>

            <ul role="list" className="max-md:border-t max-md:border-store-primary/15">
              {cart.items.map((item) => (
                <BagItem
                  key={item.id}
                  store={store}
                  item={item}
                  product={products.find(({ slug }) => slug === item.productSlug)}
                  onRemoved={(name) => sayAndFocusHeading(`Removed ${name} from your bag.`)}
                />
              ))}
            </ul>

            <div className={underListStyles}>
              <Link href={storeShopHref(store)} className={beautyTextLinkStyles}>
                <ArrowLeft aria-hidden="true" className="size-4" />
                Continue shopping
              </Link>
              <button type="button" onClick={clearBag} className={clearStyles}>
                <Trash2 aria-hidden="true" strokeWidth={1.75} className="size-4.5" />
                Clear bag
              </button>
            </div>
          </section>

          <section aria-labelledby="bag-summary-heading" className={summaryStyles}>
            <h2 id="bag-summary-heading" className="font-heading text-2xl leading-tight font-semibold">
              Order summary
            </h2>
            <dl className="mt-6 space-y-3 text-base">
              <div className={summaryRowStyles}>
                <dt className="text-foreground/80">Subtotal, {itemsText}</dt>
                <dd className="tabular-nums">{formatCedis(cart.subtotal)}</dd>
              </div>
              <div className={summaryRowStyles}>
                <dt className="text-foreground/80">Delivery</dt>
                <dd className="text-right">Arranged at checkout</dd>
              </div>
              <div
                className={`${summaryRowStyles} mt-6 border-t border-store-primary/20 pt-5 text-xl font-semibold`}
              >
                <dt className="font-heading">Items total</dt>
                <dd className="tabular-nums">{formatCedis(cart.subtotal)}</dd>
              </div>
            </dl>

            <Link href={storeCheckoutHref(store)} className={`${beautyButtonStyles} mt-7 w-full`}>
              Proceed to checkout
              <ArrowRight aria-hidden="true" className={beautyArrowStyles} />
            </Link>
            <p className="mt-4 flex items-center gap-2.5 text-[15px] leading-6 text-foreground/80">
              <Truck aria-hidden="true" strokeWidth={1.5} className="size-5 shrink-0" />
              Choose delivery or pickup at checkout.
            </p>
          </section>
        </div>
      )}

      {isRestored && suggestions.length > 0 && (
        <section aria-labelledby="bag-suggestions-heading" className="mt-14 lg:mt-20">
          <BeautySectionHeader
            id="bag-suggestions-heading"
            heading={words.related}
            link={{ label: "Shop all", href: storeShopHref(store) }}
          />
          <ProductRow
            label={words.related}
            cards={suggestions}
            storeSlug={store.slug}
            className={beautyContentSpacing}
          />
        </section>
      )}

      {/* Always on the page, so screen readers read each new message. */}
      <p role="status" className="sr-only">
        {announcement}
      </p>
    </>
  );
}

type BagItemProps = {
  store: StorefrontStore;
  item: CartItem;
  /** The product, when it is still in the store. */
  product: VendorProduct | undefined;
  onRemoved: (name: string) => void;
};

function BagItem({ store, item, product, onRemoved }: BagItemProps) {
  // The chosen option, or the size of a product without options.
  const optionText = cartOptionText(product, item.variantName);
  const size = product === undefined ? undefined : productUnit(product);
  const detail = optionText === "" ? size : optionText;
  const name = nameWithoutSize(item.productName);

  return (
    <li className={itemStyles}>
      <div className={productStyles}>
        <ProductImage src={item.imageSrc} alt="" sizes="104px" className={photoStyles} />
        <div className="min-w-0">
          <h2 className={nameStyles}>
            {product === undefined ? (
              name
            ) : (
              <Link href={storefrontProductHref(store, product.slug)} className="hover:underline">
                {name}
              </Link>
            )}
          </h2>
          {detail !== undefined && <p className={smallTextStyles}>{detail}</p>}
          <p className={smallTextStyles}>{formatCedis(item.unitPrice)} each</p>
        </div>
      </div>

      <div className="flex items-center gap-1.5">
        <CartQuantityControl storeSlug={store.slug} item={item} />
        <CartRemoveButton storeSlug={store.slug} item={item} place="bag" onRemoved={onRemoved} />
      </div>
      <p className={totalStyles}>{formatCedis(itemTotal(item))}</p>
    </li>
  );
}
