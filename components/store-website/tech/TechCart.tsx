"use client";

import Link from "next/link";
import { CartQuantityControl } from "@/components/cart/CartQuantityControl";
import { CartRemoveButton } from "@/components/cart/CartRemoveButton";
import { useCartPage } from "@/components/cart/useCartPage";
import { ProductImage } from "@/components/marketplace/ProductImage";
import { TechProductGroupRow } from "@/components/store-website/tech/TechProductRows";
import {
  techCheckoutButtonStyles,
  techCheckoutLayoutStyles,
  techPageHeadingStyles,
  techWhiteButtonStyles,
} from "@/components/store-website/tech/techStyles";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Spinner } from "@/components/ui/Spinner";
import { itemTotal } from "@/lib/cart";
import { formatCedis } from "@/lib/format-price";
import { shopperDetails } from "@/lib/product-details";
import { layoutStyleFor } from "@/lib/store-business-types";
import { keyDetails } from "@/lib/store-details";
import { storeCheckoutHref, storeShopHref } from "@/lib/store-website";
import { cartOptionText, storefrontHref, storefrontProductHref } from "@/lib/storefront";
import type {
  CartItem,
  StorefrontStore,
  StoreProductCard,
  StoreWebsite,
  VendorProduct,
} from "@/lib/types";

// The cart of a Tech store (19.1): one line for each product with its option and
// the details buyers check, the total on the store's dark colour like at the
// checkout, then products that are not in the cart yet.
//
// Only this store's items are here (CA1).
//
// Client Component: it reads and changes the cart.

type TechCartProps = {
  store: StorefrontStore;
  businessType: StoreWebsite["businessType"];
  /** The store's products, to link an item and name its details. */
  products: VendorProduct[];
  /** The same products as cards, for the row under the cart. */
  cards: StoreProductCard[];
};

const mostSuggestions = 5;
const detailsPerItem = 2;

// ── Styles ───────────────────────────────────────────────────

const countStyles = "text-base text-muted-foreground";

// Phones: the photo beside the words, the quantity and the total under both.
const itemStyles =
  "grid grid-cols-[5rem_minmax(0,1fr)_auto] items-center gap-x-4 gap-y-4 border-b border-border py-5 " +
  "md:grid-cols-[6rem_minmax(0,1fr)_auto_7.5rem] md:gap-x-5";
const photoStyles = "rounded-md bg-store-band";
const itemNameStyles =
  "font-heading text-base leading-6 font-bold wrap-break-word underline-offset-4 lg:text-lg";
const optionStyles = "text-[15px] leading-6 font-medium";
const factsStyles = "mt-0.5 text-sm leading-5.5 text-muted-foreground";
const quantityStyles = "flex items-center gap-1 max-md:col-span-2";
const totalStyles =
  "text-right font-heading text-base font-bold whitespace-nowrap tabular-nums lg:text-lg";

const underListStyles = "mt-2 flex flex-wrap items-center justify-between gap-x-6";
const quietButtonStyles =
  "inline-flex min-h-11 items-center rounded-sm text-[15px] font-semibold underline-offset-4 " +
  "hover:underline";

const summaryStyles =
  "rounded-xl bg-store-primary p-5 text-surface max-lg:mt-6 sm:p-6 lg:sticky lg:top-28";
const summaryRowStyles = "flex items-baseline justify-between gap-4";

export function TechCart({ store, businessType, products, cards }: TechCartProps) {
  const { cart, isRestored, headingRef, announcement, handleRemoved, clearCart } = useCartPage(
    store.slug,
    "cart",
  );

  const isEmpty = cart.items.length === 0;
  const itemsText = cart.itemCount === 1 ? "1 item" : `${cart.itemCount} items`;

  const suggestions = cards
    .filter((card) => !card.outOfStock)
    .filter((card) => cart.items.every((item) => item.productSlug !== card.slug))
    .slice(0, mostSuggestions);

  return (
    <>
      <Breadcrumbs
        items={[{ label: "Home", href: storefrontHref(store) }]}
        current="Cart"
        className="py-4 lg:py-6"
      />

      <div className="flex flex-wrap items-baseline gap-x-4">
        <h1 ref={headingRef} tabIndex={-1} className={`${techPageHeadingStyles} focus:outline-none`}>
          Your cart
        </h1>
        {isRestored && !isEmpty && <p className={countStyles}>{itemsText}</p>}
      </div>

      {!isRestored && (
        <div className="flex justify-center py-24">
          <Spinner label="Loading your cart" />
        </div>
      )}

      {isRestored && isEmpty && (
        <div className="mt-4 border-t border-foreground/20 pt-6">
          <p className="text-base leading-7">Your cart is empty.</p>
          <Link href={storeShopHref(store)} className={`${techCheckoutButtonStyles} mt-5`}>
            Shop all products
          </Link>
        </div>
      )}

      {isRestored && !isEmpty && (
        <div className={`mt-4 lg:mt-6 ${techCheckoutLayoutStyles}`}>
          <section aria-label="In your cart">
            <ul role="list" className="border-t border-foreground/20">
              {cart.items.map((item) => (
                <TechCartItem
                  key={item.id}
                  store={store}
                  item={item}
                  product={products.find(({ slug }) => slug === item.productSlug)}
                  onRemoved={handleRemoved}
                />
              ))}
            </ul>
            <div className={underListStyles}>
              <Link
                href={storeShopHref(store)}
                className={`${quietButtonStyles} text-store-action`}
              >
                Continue shopping
              </Link>
              <button
                type="button"
                onClick={clearCart}
                className={`${quietButtonStyles} text-muted-foreground hover:text-error`}
              >
                Clear cart
              </button>
            </div>
          </section>

          <section aria-labelledby="cart-summary-heading" className={summaryStyles}>
            <h2 id="cart-summary-heading" className="font-heading text-lg font-bold">
              Order summary
            </h2>
            <dl className="mt-4 space-y-2.5 text-[15px] leading-6">
              <div className={summaryRowStyles}>
                <dt className="text-surface/80">Delivery fee</dt>
                <dd className="text-right">Agreed on WhatsApp</dd>
              </div>
              <div
                className={`${summaryRowStyles} border-t border-surface/25 pt-4 font-heading text-xl font-extrabold`}
              >
                <dt>Items total</dt>
                <dd className="tabular-nums">{formatCedis(cart.subtotal)}</dd>
              </div>
            </dl>
            <Link
              href={storeCheckoutHref(store)}
              className={`${techWhiteButtonStyles} mt-5 min-h-13! w-full text-base! font-bold!`}
            >
              Checkout
            </Link>
            <p className="mt-4 text-sm leading-5.5 text-surface/80">
              Choose delivery or pickup next. Nothing is paid on this website.
            </p>
          </section>
        </div>
      )}

      {isRestored && suggestions.length > 0 && (
        <section aria-labelledby="cart-suggestions-heading" className="mt-12 lg:mt-20">
          <TechProductGroupRow
            group={{
              heading: `More from ${store.name}`,
              headingId: "cart-suggestions-heading",
              cards: suggestions,
            }}
            storeSlug={store.slug}
            layoutStyle={layoutStyleFor(businessType)}
            shopHref={storeShopHref(store)}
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

type TechCartItemProps = {
  store: StorefrontStore;
  item: CartItem;
  /** The product, when it is still in the store. */
  product: VendorProduct | undefined;
  onRemoved: (name: string) => void;
};

function TechCartItem({ store, item, product, onRemoved }: TechCartItemProps) {
  const optionText = cartOptionText(product, item.variantName);
  const facts =
    product === undefined ? [] : keyDetails(shopperDetails(product).short, detailsPerItem);

  return (
    <li className={itemStyles}>
      <ProductImage src={item.imageSrc} alt="" sizes="96px" className={photoStyles} />

      <div className="min-w-0 max-md:col-span-2">
        <h2 className={itemNameStyles}>
          {product === undefined ? (
            item.productName
          ) : (
            <Link href={storefrontProductHref(store, product.slug)} className="hover:underline">
              {item.productName}
            </Link>
          )}
        </h2>
        {optionText !== "" && <p className={optionStyles}>{optionText}</p>}
        {facts.length > 0 && (
          <p className={factsStyles}>
            {facts.map(({ name, value }) => `${name}: ${value}`).join(", ")}
          </p>
        )}
        {item.quantity > 1 && <p className={factsStyles}>{formatCedis(item.unitPrice)} each</p>}
      </div>

      <div className={quantityStyles}>
        <CartQuantityControl storeSlug={store.slug} item={item} />
        <CartRemoveButton storeSlug={store.slug} item={item} onRemoved={onRemoved} />
      </div>
      <p className={totalStyles}>{formatCedis(itemTotal(item))}</p>
    </li>
  );
}
