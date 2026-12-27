"use client";

import { useState } from "react";
import Link from "next/link";
import { CircleCheck, ShoppingBag, Store, Truck } from "lucide-react";
import { WhatsAppIcon } from "@/app/_components/WhatsAppIcon";
import { useCart } from "@/components/cart/useCart";
import { discountPercentage } from "@/components/marketplace/DiscountBadge";
import { BeautyGallery } from "@/components/store-website/beauty/BeautyGallery";
import { BeautyProductRow } from "@/components/store-website/beauty/BeautyProductRow";
import { BeautyProductTabs } from "@/components/store-website/beauty/BeautyProductTabs";
import { BeautySectionHeader } from "@/components/store-website/beauty/BeautySectionHeader";
import {
  beautyButtonStyles,
  beautyContentSpacing,
  beautyOutlineStyles,
  beautyPageHeadingStyles,
} from "@/components/store-website/beauty/beautyStyles";
import { beautyWords } from "@/components/store-website/beauty/beautyWords";
import { FragranceProductRow } from "@/components/store-website/fragrance/FragranceProductRow";
import { FragranceProfile } from "@/components/store-website/fragrance/FragranceProfile";
import { StoreWishlistButton } from "@/components/store-website/StoreWishlistButton";
import { ProductStockNote } from "@/components/storefront/ProductStockNote";
import { QuantityControl } from "@/components/storefront/QuantityControl";
import type { ProductChoice } from "@/components/storefront/useProductChoice";
import { VariantSelector } from "@/components/storefront/VariantSelector";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { itemName } from "@/lib/cart";
import { shopperDetails } from "@/lib/product-details";
import { storeBuyNowHref } from "@/lib/checkout";
import { formatCedis } from "@/lib/format-price";
import { nameWithoutSize, productUnit } from "@/lib/store-catalog";
import { storeShopHref } from "@/lib/store-website";
import {
  backInStockMessage,
  productQuestionMessage,
  storefrontCartHref,
} from "@/lib/storefront";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import type {
  StorefrontStore,
  StoreMenuLink,
  StoreProductCard,
  StoreWebsite,
  VendorProduct,
} from "@/lib/types";

// A product's page in a Beauty (17.35) or Fragrance store: the photos on the left; the
// name, price, options and buttons on the right, with how it can be received.
// Under both, a fragrance's notes and details, everything there is to read, then
// other products of the store.
//
//   Add to bag   puts it in the store's bag and says so
//   Buy now      the store's checkout with only this product
//
// Client Component: it adds to the bag. The choices are kept by the page
// around it (ProductDetailsAssembly).

type BeautyProductViewProps = {
  store: StorefrontStore;
  website: StoreWebsite;
  product: VendorProduct;
  choice: ProductChoice;
  relatedCards: StoreProductCard[];
  breadcrumbItems: StoreMenuLink[];
  categoryHref?: string;
};

const mostRelated = 4;

// ── Styles ───────────────────────────────────────────────────

const layoutStyles =
  "grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-start lg:gap-14 xl:gap-18";
const detailsStyles = "flex flex-col lg:pt-1";

const categoryStyles =
  "inline-flex min-h-6 items-center self-start rounded-sm text-[15px] font-medium text-store-primary";
const priceStyles =
  "font-heading text-[1.75rem] leading-tight font-bold text-store-accent lg:text-[2rem]";
const originalPriceStyles = "text-base text-muted-foreground line-through";
const savingStyles = "rounded-[6px] bg-[#9b4a56] px-2 py-0.5 text-xs leading-5 font-semibold text-surface";

const descriptionStyles = "mt-5 text-base leading-7 text-foreground/85";
const choicesStyles = "mt-7 flex flex-col gap-6 border-t border-store-primary/15 pt-7";
const buttonsStyles = "mt-6 grid gap-3 min-[400px]:grid-cols-2";

const addedStyles =
  "mt-3 flex flex-wrap items-center gap-x-3 rounded-control bg-store-band px-4 py-1 text-[15px]";
const askStyles =
  "mt-3 inline-flex min-h-11 items-center gap-2.5 self-start rounded-sm text-[15px] font-medium " +
  "text-store-primary underline decoration-store-primary/40 underline-offset-[6px] " +
  "hover:decoration-store-primary";

const receivingStyles = "mt-6 border-t border-store-primary/15 pt-6";
const receivingRowStyles = "flex items-start gap-4 [&>svg]:mt-0.5 [&>svg]:size-6 [&>svg]:shrink-0";

export function BeautyProductView({
  store,
  website,
  product,
  choice,
  relatedCards,
  breadcrumbItems,
  categoryHref,
}: BeautyProductViewProps) {
  const { line, price, unavailableReason } = choice;
  const cart = useCart(store.slug);

  // The last thing added. The message shows only while the same option is
  // chosen, so it never describes a different one.
  const [lastAdded, setLastAdded] = useState<{ lineId: string; text: string }>();
  const addedText = lastAdded?.lineId === line.id ? lastAdded.text : undefined;

  const canBuy = unavailableReason === undefined;
  const isFragrance = website.templateId === "fragrance";
  const ProductRow = isFragrance ? FragranceProductRow : BeautyProductRow;
  const words = beautyWords(website.businessType);
  const size = productUnit(product);
  // The rest of the description is in the tabs below.
  const [firstSentence] = product.description.split(/(?<=[.!?])\s+/);
  const saving = discountPercentage(price.original, price.current);

  const question = canBuy
    ? productQuestionMessage(store, itemName(line))
    : backInStockMessage(store, itemName(line));
  const questionHref = buildWhatsAppUrl(store.whatsAppNumber, question);

  function addToBag() {
    cart.addItem(line);
    setLastAdded({ lineId: line.id, text: `${line.quantity} x ${itemName(line)} added.` });
  }

  return (
    <>
      <Breadcrumbs items={breadcrumbItems} current={product.name} className="py-5 lg:py-6" />

      <div className={layoutStyles}>
        <BeautyGallery photos={choice.photos} productName={product.name} />

        <div className={detailsStyles}>
          {categoryHref === undefined ? (
            <p className={categoryStyles}>{product.category}</p>
          ) : (
            <Link
              href={categoryHref}
              className={`${categoryStyles} underline-offset-[6px] hover:underline`}
            >
              {product.category}
            </Link>
          )}

          <div className="mt-2 flex items-start justify-between gap-5">
            <h1 className={`${beautyPageHeadingStyles} min-w-0 wrap-break-word`}>
              {nameWithoutSize(product.name)}
            </h1>
            <StoreWishlistButton
              storeSlug={store.slug}
              productSlug={product.slug}
              productName={product.name}
              className="shrink-0"
            />
          </div>
          {size !== undefined && <p className="mt-1.5 text-base text-muted-foreground">{size}</p>}

          <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className={priceStyles}>{formatCedis(price.current)}</span>
            {saving >= 1 && price.original !== undefined && (
              <>
                <span className={originalPriceStyles}>
                  <span className="sr-only">, was </span>
                  {formatCedis(price.original)}
                </span>
                <span className={savingStyles}>{saving}% off</span>
              </>
            )}
          </p>

          <p className={descriptionStyles}>{firstSentence}</p>

          <div className={choicesStyles}>
            <VariantSelector
              groups={product.optionGroups}
              selection={choice.selection}
              onSelect={choice.chooseValue}
              isValueAvailable={choice.canChoose}
            />
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <span aria-hidden="true" className="text-[15px] font-semibold">
                Quantity
              </span>
              <QuantityControl
                value={choice.quantity}
                onChange={choice.setQuantity}
                max={choice.mostToChoose}
              />
              <ProductStockNote stock={choice.stock} />
            </div>
          </div>

          {!canBuy && (
            <p className="mt-6 text-[15px] font-semibold text-warning-strong">{unavailableReason}</p>
          )}
          <div className={buttonsStyles}>
            <button
              type="button"
              onClick={addToBag}
              disabled={!canBuy}
              className={beautyOutlineStyles}
            >
              <ShoppingBag aria-hidden="true" strokeWidth={1.75} className="size-5" />
              Add to bag
            </button>
            {canBuy ? (
              <Link href={storeBuyNowHref(store, line)} className={beautyButtonStyles}>
                Buy now
              </Link>
            ) : (
              <button type="button" disabled className={beautyButtonStyles}>
                Buy now
              </button>
            )}
          </div>

          {/* Always on the page, so screen readers read the message when it
              appears. */}
          <div role="status">
            {addedText !== undefined && (
              <div className={addedStyles}>
                <CircleCheck aria-hidden="true" className="size-5 shrink-0 text-store-primary" />
                {addedText}
                <Link
                  href={storefrontCartHref(store)}
                  className="ml-auto inline-flex min-h-11 items-center font-semibold text-store-primary underline underline-offset-4"
                >
                  View bag
                </Link>
              </div>
            )}
          </div>

          {questionHref !== undefined && (
            <a href={questionHref} target="_blank" rel="noopener noreferrer" className={askStyles}>
              <WhatsAppIcon className="size-5" />
              {canBuy ? "Ask about this product" : "Ask when it will be back"}
              <span className="sr-only"> (opens WhatsApp in a new tab)</span>
            </a>
          )}

          <div className={receivingStyles}>
            <h2 className="sr-only">Delivery and pickup</h2>
            <ul role="list" className="grid gap-5 text-store-primary min-[400px]:grid-cols-2">
              <li className={receivingRowStyles}>
                <Truck aria-hidden="true" strokeWidth={1.5} />
                <ReceivingWords name="Doorstep delivery" text="Arranged with the seller" />
              </li>
              <li className={receivingRowStyles}>
                <Store aria-hidden="true" strokeWidth={1.5} />
                <ReceivingWords name="Self pickup" text={`Collect in ${store.location.split(",")[0]}`} />
              </li>
            </ul>
          </div>
        </div>
      </div>

      {isFragrance && <FragranceProfile store={store} product={product} />}

      <BeautyProductTabs
        description={product.description}
        details={isFragrance ? undefined : shopperDetails(product)}
        policies={website.policies}
        className="mt-14 lg:mt-20"
      />

      {relatedCards.length > 0 && (
        <section aria-labelledby="beauty-related-heading" className="mt-14 lg:mt-20">
          <BeautySectionHeader
            id="beauty-related-heading"
            heading={words.related}
            link={{ label: "Shop all", href: storeShopHref(store) }}
          />
          <ProductRow
            label={words.related}
            cards={relatedCards.slice(0, mostRelated)}
            storeSlug={store.slug}
            className={beautyContentSpacing}
          />
        </section>
      )}
    </>
  );
}

function ReceivingWords({ name, text }: { name: string; text: string }) {
  return (
    <span className="min-w-0 text-[15px] leading-6">
      <span className="block font-semibold text-foreground">{name}</span>
      <span className="block text-muted-foreground">{text}</span>
    </span>
  );
}
