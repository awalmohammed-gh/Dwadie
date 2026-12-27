"use client";

import { useState } from "react";
import Link from "next/link";
import { ProductAvailability } from "@/components/marketplace/ProductAvailability";
import { ProductDetailActions } from "@/components/storefront/ProductDetailActions";
import { ProductDetailDescription } from "@/components/storefront/ProductDetailDescription";
import { ProductDetailPrice } from "@/components/storefront/ProductDetailPrice";
import { ProductDetailTitle } from "@/components/storefront/ProductDetailTitle";
import { ProductGallery } from "@/components/storefront/ProductGallery";
import { ProductPolicies } from "@/components/storefront/ProductPolicies";
import { QuantityControl } from "@/components/storefront/QuantityControl";
import { RelatedProducts } from "@/components/storefront/RelatedProducts";
import { VariantSelector } from "@/components/storefront/VariantSelector";
import { StoreWishlistButton } from "@/components/store-website/StoreWishlistButton";
import { useStoreWebsite } from "@/components/store-website/useStoreWebsite";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { cartItemId, largestQuantity } from "@/lib/cart";
import { layoutStyleFor } from "@/lib/store-business-types";
import { storeShopHref } from "@/lib/store-website";
import {
  firstSelection,
  isValueAvailable,
  productPhotos,
  productPrice,
  variantForSelection,
  type OptionSelection,
} from "@/lib/storefront";
import type {
  CartItem,
  StorefrontStore,
  StoreMenuLink,
  StoreProductCard,
  StoreWebsite,
  VendorProduct,
} from "@/lib/types";

// A product's page in a store (10.29, SV19): the approved product parts in
// order.
//
//   Breadcrumbs        the levels above, then this product (16.25)
//   ProductGallery     photos (10.15 to 10.17), beside the details from 1024px
//   details            category, title with the wishlist heart (16.27),
//                      price, stock, options, quantity and actions (10.18 to
//                      10.24), how soon the store replies, the description
//                      (10.20), then delivery, returns and payment (17.32)
//   RelatedProducts    more from the same store (10.25)
//
// Every template uses this page, in its own colours, corners and product
// cards. Boutique also has tall photos and lighter headings (17.32).
//
// The store's header and footer come from the store website's frame
// (app/[storeSlug]/layout.tsx, 16.34), and the page around this sets the
// width. The marketplace has its own product page.
//
// Client Component: it keeps the chosen options and quantity.
// The page gives it a key per product, so moving to another product starts
// fresh instead of keeping the last product's size.

type ProductDetailsAssemblyProps = {
  store: StorefrontStore;
  /** The website the page was built with (websiteFor). */
  builtWebsite: StoreWebsite;
  product: VendorProduct;
  /** Other products from the store. */
  relatedCards: StoreProductCard[];
  /** The levels above this product, top first, e.g. Home, then its
      category (16.25). */
  breadcrumbItems: StoreMenuLink[];
  /** The page of the product's category, when the website lists it. */
  categoryHref?: string;
};

// ── Styles ───────────────────────────────────────────────────

// 16px above the breadcrumbs, 24px under them.
const breadcrumbSpacing = "pt-4 pb-6";

// Photos and details: stacked, side by side in two equal columns from
// 1024px with 56px between them, their tops lined up.
const productLayout = "grid gap-6 lg:grid-cols-2 lg:items-start lg:gap-14";

// While the longer column scrolls, the photo stays 104px from the top, just
// under the store's header, on screens tall enough to show all of it.
const galleryStyles = "lg:[@media(min-height:860px)]:sticky lg:top-26";

// The details column, its parts spaced by the margins below.
const detailsColumn = "flex max-w-[34rem] flex-col lg:pt-2";

// The category above the title: 13px semibold grey, a link when it has a page.
const categoryStyles = "text-[13px] font-semibold text-muted-foreground";
const categoryLinkStyles =
  "inline-flex min-h-6 items-center self-start rounded-sm underline-offset-4 " +
  "hover:text-foreground hover:underline";

// The title with the wishlist heart on its right, lined up at the top.
const titleRowStyles = "flex items-start justify-between gap-4";

// Spacing between the details' parts.
const titleSpacing = "mt-1";
const priceSpacing = "mt-3";
const stockSpacing = "mt-1";
const optionsSpacing = "mt-6";
const actionsSpacing = "mt-6";
const descriptionSpacing = "mt-8";
const policiesSpacing = "mt-6";

// How soon the store replies: small and grey, under the WhatsApp button.
const replyStyles = "mt-3 text-[13px] leading-5 text-muted-foreground";

const descriptionHeadingStyles = "mb-2 font-sans text-[15px] font-semibold text-foreground";

// "More from..." 64px under the product, 88px from 1024px.
const relatedSpacing = "mt-16 lg:mt-22";

export function ProductDetailsAssembly({
  store,
  builtWebsite,
  product,
  relatedCards,
  breadcrumbItems,
  categoryHref,
}: ProductDetailsAssemblyProps) {
  const website = useStoreWebsite(builtWebsite);
  const isBoutique = website.templateId === "boutique";

  const [selection, setSelection] = useState<OptionSelection>(() =>
    firstSelection(product),
  );
  const [quantity, setQuantity] = useState(1);

  const hasOptions = product.optionGroups.length > 0;
  const variant = variantForSelection(product, selection);
  const price = productPrice(product, variant);
  const photos = productPhotos(product);

  // The option's name in the cart: the variant's own name, or the chosen
  // values when no variant matches (it then can't be bought anyway).
  let variantName = "";
  if (hasOptions) {
    variantName =
      variant?.name ??
      product.optionGroups.map((group) => selection[group.name]).join(" / ");
  }

  // Why it can't be bought, if it can't (SV16).
  let unavailableReason: string | undefined;
  if (product.availability === "out_of_stock") {
    unavailableReason = "Out of stock";
  } else if (hasOptions && (variant === undefined || !variant.available)) {
    unavailableReason = "This option is unavailable. Choose another.";
  }

  // The item as it would go in the cart.
  const line: CartItem = {
    id: cartItemId(product.slug, variantName),
    productSlug: product.slug,
    productName: product.name,
    variantName,
    unitPrice: price.current,
    quantity,
    imageSrc: photos[0],
  };

  // The stock label (4.13) shows only "Out of stock": the dashboard doesn't
  // count stock, so there is no number to show otherwise.
  let stockCount: number | undefined;
  if (product.availability === "out_of_stock") {
    stockCount = 0;
  }

  function chooseValue(groupName: string, value: string) {
    setSelection({ ...selection, [groupName]: value });
  }

  return (
    <>
      <Breadcrumbs
        items={breadcrumbItems}
        current={product.name}
        className={breadcrumbSpacing}
      />

      <div className={productLayout}>
        <ProductGallery
          photos={photos}
          productName={product.name}
          photoShape={isBoutique ? "tall" : "square"}
          className={galleryStyles}
        />

        <div className={detailsColumn}>
          {categoryHref === undefined ? (
            <p className={categoryStyles}>{product.category}</p>
          ) : (
            <Link href={categoryHref} className={`${categoryStyles} ${categoryLinkStyles}`}>
              {product.category}
            </Link>
          )}
          <div className={`${titleRowStyles} ${titleSpacing}`}>
            <ProductDetailTitle isEditorial={isBoutique}>{product.name}</ProductDetailTitle>
            <StoreWishlistButton
              storeSlug={store.slug}
              productSlug={product.slug}
              productName={product.name}
              className="shrink-0"
            />
          </div>
          <ProductDetailPrice
            currentPrice={price.current}
            originalPrice={price.original}
            isEditorial={isBoutique}
            className={priceSpacing}
          />
          <ProductAvailability stockCount={stockCount} className={stockSpacing} />

          <VariantSelector
            groups={product.optionGroups}
            selection={selection}
            onSelect={chooseValue}
            isValueAvailable={(groupName, value) =>
              isValueAvailable(product, selection, groupName, value)
            }
            className={optionsSpacing}
          />

          <ProductDetailActions
            store={store}
            line={line}
            unavailableReason={unavailableReason}
            quantityControl={
              <QuantityControl
                value={quantity}
                onChange={setQuantity}
                max={largestQuantity}
                label="Quantity"
                className="shrink-0"
              />
            }
            className={actionsSpacing}
          />
          <p className={replyStyles}>{website.contact.responseTime}</p>

          <div className={descriptionSpacing}>
            <h2 className={descriptionHeadingStyles}>Description</h2>
            <ProductDetailDescription>{product.description}</ProductDetailDescription>
          </div>

          <ProductPolicies policies={website.policies} className={policiesSpacing} />
        </div>
      </div>

      <RelatedProducts
        cards={relatedCards}
        storeSlug={store.slug}
        storeName={store.name}
        shopHref={storeShopHref(store)}
        templateId={website.templateId}
        layoutStyle={layoutStyleFor(website.businessType)}
        className={relatedSpacing}
      />
    </>
  );
}
