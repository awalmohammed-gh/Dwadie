"use client";

import Link from "next/link";
import { WhatsAppIcon } from "@/app/_components/WhatsAppIcon";
import { discountPercentage } from "@/components/marketplace/DiscountBadge";
import { StoreWishlistButton } from "@/components/store-website/StoreWishlistButton";
import { TechGallery } from "@/components/store-website/tech/TechGallery";
import { TechProductDetails } from "@/components/store-website/tech/TechProductDetails";
import { TechProductGroupRow } from "@/components/store-website/tech/TechProductRows";
import {
  techCheckoutButtonStyles,
  techCheckoutOutlineStyles,
} from "@/components/store-website/tech/techStyles";
import { ProductStockNote } from "@/components/storefront/ProductStockNote";
import { QuantityControl } from "@/components/storefront/QuantityControl";
import { useProductActions } from "@/components/storefront/useProductActions";
import type { ProductChoice } from "@/components/storefront/useProductChoice";
import { VariantSelector } from "@/components/storefront/VariantSelector";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { formatCedis } from "@/lib/format-price";
import { shopperDetails } from "@/lib/product-details";
import { layoutStyleFor } from "@/lib/store-business-types";
import { keyDetails } from "@/lib/store-details";
import { storeShopHref } from "@/lib/store-website";
import { storefrontCartHref } from "@/lib/storefront";
import type {
  StorefrontStore,
  StoreMenuLink,
  StoreProductCard,
  StoreWebsite,
  VendorProduct,
} from "@/lib/types";

// A product's page in a Tech store (19.1).
//
//   the photo      beside the name, the details buyers compare most, the price,
//                  the options and the buttons
//   a data sheet   the specifications, the description and how the store
//                  delivers, across the whole page (TechProductDetails)
//   more products  one row
//
// Client Component: it adds to the cart. The choices are kept by the page
// around it (ProductDetailsAssembly).

type TechProductViewProps = {
  store: StorefrontStore;
  website: StoreWebsite;
  product: VendorProduct;
  choice: ProductChoice;
  relatedCards: StoreProductCard[];
  breadcrumbItems: StoreMenuLink[];
  categoryHref?: string;
};

const mostKeyDetails = 3;

// ── Styles ───────────────────────────────────────────────────

const layoutStyles =
  "grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-start lg:gap-12 xl:gap-16";
const buyingStyles = "flex min-w-0 flex-col";

const categoryStyles = "text-sm leading-6 font-semibold text-muted-foreground";
const categoryLinkStyles =
  "self-start rounded-sm underline-offset-4 hover:text-store-action hover:underline";
const nameStyles =
  "min-w-0 font-heading text-[1.75rem] leading-[1.15] font-extrabold tracking-[-0.025em] " +
  "wrap-break-word text-foreground lg:text-[2.25rem]";

// Side by side, a line between each. The first is level with the name above it.
const keyDetailsStyles =
  "mt-5 flex border-y border-border py-3.5 [&>div]:flex-1 [&>div]:border-l [&>div]:border-border " +
  "[&>div]:px-3 [&>div:first-child]:border-l-0 [&>div:first-child]:pl-0 sm:[&>div]:px-5";
const keyNameStyles = "text-[13px] leading-5 text-muted-foreground";
const keyValueStyles = "text-[15px] leading-5.5 font-semibold wrap-break-word";

const priceStyles =
  "font-heading text-[2rem] leading-tight font-extrabold tracking-[-0.03em] tabular-nums lg:text-4xl";
const oldPriceStyles = "text-base text-muted-foreground line-through";
const savingStyles = "mt-1 text-[15px] leading-6 font-semibold text-store-action";

const quantityRowStyles = "mt-6 flex flex-wrap items-center gap-x-5 gap-y-3";
const buttonsStyles = "mt-4 flex flex-col gap-3 sm:[&>*]:w-full!";
// The button turns grey when the item can't be bought.
const offStyles = "disabled:cursor-not-allowed disabled:bg-foreground/12 disabled:text-foreground/60";

const addedStyles = "mt-3 flex flex-wrap items-center gap-x-4 text-[15px] leading-6 font-medium";
const viewCartStyles =
  "inline-flex min-h-11 items-center font-semibold text-store-action underline underline-offset-4 " +
  "hover:text-store-action-hover";

export function TechProductView({
  store,
  website,
  product,
  choice,
  relatedCards,
  breadcrumbItems,
  categoryHref,
}: TechProductViewProps) {
  const { line, price, unavailableReason } = choice;
  const { canBuy, addToCart, addedText, whatsAppHref, whatsAppText } = useProductActions({
    store,
    line,
    unavailableReason,
    place: "cart",
  });

  const specifications = shopperDetails(product).short;
  // With so few, the specifications below would only say the same again.
  const beside =
    specifications.length > mostKeyDetails ? keyDetails(specifications, mostKeyDetails) : [];

  const discount = discountPercentage(price.original, price.current);

  return (
    <>
      <Breadcrumbs items={breadcrumbItems} current={product.name} className="py-4 lg:py-6" />

      <div className={layoutStyles}>
        <TechGallery photos={choice.photos} productName={product.name} />

        <div className={buyingStyles}>
          {categoryHref === undefined ? (
            <p className={categoryStyles}>{product.category}</p>
          ) : (
            <Link href={categoryHref} className={`${categoryStyles} ${categoryLinkStyles}`}>
              {product.category}
            </Link>
          )}
          <div className="mt-1 flex items-start justify-between gap-4">
            <h1 className={nameStyles}>{product.name}</h1>
            <StoreWishlistButton
              storeSlug={store.slug}
              productSlug={product.slug}
              productName={product.name}
              className="shrink-0"
            />
          </div>

          {beside.length > 0 && (
            <dl aria-label="Key details" className={keyDetailsStyles}>
              {beside.map(({ name, value }) => (
                <div key={name}>
                  <dt className={keyNameStyles}>{name}</dt>
                  <dd className={keyValueStyles}>{value}</dd>
                </div>
              ))}
            </dl>
          )}

          <p className="mt-6 flex flex-wrap items-baseline gap-x-3">
            <span className={priceStyles}>{formatCedis(price.current)}</span>
            {discount >= 1 && price.original !== undefined && (
              <span className={oldPriceStyles}>
                <span className="sr-only">, was </span>
                {formatCedis(price.original)}
              </span>
            )}
          </p>
          {discount >= 1 && price.original !== undefined && (
            <p className={savingStyles}>
              You save {formatCedis(price.original - price.current)} ({discount}%)
            </p>
          )}

          <VariantSelector
            groups={product.optionGroups}
            selection={choice.selection}
            onSelect={choice.chooseValue}
            isValueAvailable={choice.canChoose}
            className="mt-6"
          />

          {canBuy ? (
            <div className={quantityRowStyles}>
              <QuantityControl
                value={choice.quantity}
                onChange={choice.setQuantity}
                max={choice.mostToChoose}
              />
              <ProductStockNote stock={choice.stock} />
            </div>
          ) : (
            <p className="mt-6 text-[15px] font-semibold text-error">{unavailableReason}</p>
          )}

          <div className={buttonsStyles}>
            <button
              type="button"
              onClick={addToCart}
              disabled={!canBuy}
              className={`${techCheckoutButtonStyles} ${offStyles}`}
            >
              Add to cart
            </button>
            {whatsAppHref !== undefined && (
              <a
                href={whatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className={techCheckoutOutlineStyles}
              >
                <WhatsAppIcon className="size-5" />
                {whatsAppText}
                <span className="sr-only"> (opens WhatsApp in a new tab)</span>
              </a>
            )}
          </div>

          {/* Always on the page, so screen readers read the message when it
              appears. */}
          <div role="status">
            {addedText !== "" && (
              <p className={addedStyles}>
                {addedText}
                <Link href={storefrontCartHref(store)} className={viewCartStyles}>
                  View cart
                </Link>
              </p>
            )}
          </div>

          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            {website.contact.responseTime}
          </p>
        </div>
      </div>

      <TechProductDetails
        product={product}
        policies={website.policies}
        className="mt-10 lg:mt-14"
      />

      {relatedCards.length > 0 && (
        <section
          aria-labelledby="related-products-heading"
          className="border-t border-foreground/20 pt-8 lg:pt-10"
        >
          <TechProductGroupRow
            group={{
              heading: `More from ${store.name}`,
              headingId: "related-products-heading",
              cards: relatedCards,
            }}
            storeSlug={store.slug}
            layoutStyle={layoutStyleFor(website.businessType)}
            shopHref={storeShopHref(store)}
          />
        </section>
      )}
    </>
  );
}
