"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ProductAvailability } from "@/components/marketplace/ProductAvailability";
import { PageContainer } from "@/components/layout/PageContainer";
import { ProductDetailActions } from "@/components/storefront/ProductDetailActions";
import { ProductDetailDescription } from "@/components/storefront/ProductDetailDescription";
import { ProductDetailPrice } from "@/components/storefront/ProductDetailPrice";
import { ProductDetailTitle } from "@/components/storefront/ProductDetailTitle";
import { ProductGallery } from "@/components/storefront/ProductGallery";
import { QuantityControl } from "@/components/storefront/QuantityControl";
import { RelatedProducts } from "@/components/storefront/RelatedProducts";
import { useStoreCart } from "@/components/storefront/StoreCartProvider";
import { StoreFooter } from "@/components/storefront/StoreFooter";
import { StoreNavbar } from "@/components/storefront/StoreNavbar";
import { VariantSelector } from "@/components/storefront/VariantSelector";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import {
  cartLineId,
  firstSelection,
  isValueAvailable,
  largestQuantity,
  productForCard,
  productPhotos,
  productPrice,
  singleItemLine,
  storefrontHref,
  toProductCard,
  variantForSelection,
  type OptionSelection,
} from "@/lib/storefront";
import type {
  MarketplaceProduct,
  StorefrontCartLine,
  StorefrontStore,
  VendorProduct,
} from "@/lib/types";

// A product's page in a store (10.29, SV19): the approved product parts in
// order, and nothing new.
//
//   StoreNavbar        the store's header with its cart (10.3)
//   Breadcrumbs        the store, then this product (2.x, approved)
//   ProductGallery     photos (10.15 to 10.17), beside the details from 1024px
//   details            title, price, stock, options, quantity, actions
//                      (10.18 to 10.24), then the description (10.20)
//   RelatedProducts    more from the same store (10.25)
//   StoreFooter        (10.27)
//
// Client Component: it keeps the chosen options and quantity.
// The page gives it a key per product, so moving to another product starts
// fresh instead of keeping the last product's size.

type ProductDetailsAssemblyProps = {
  store: StorefrontStore;
  product: VendorProduct;
  /** Other products from the store (relatedProducts). */
  related: VendorProduct[];
};

// ── Styles ───────────────────────────────────────────────────

// 16px above the breadcrumbs, 24px under them.
const breadcrumbSpacing = "pt-4 pb-6";

// Photos and details: stacked, side by side in two equal columns from
// 1024px with 40px between them, their tops lined up.
const productLayout = "grid gap-8 lg:grid-cols-2 lg:items-start lg:gap-10";

// The details column, its parts spaced by the margins below.
const detailsColumn = "flex flex-col";

// The category above the title: 13px semibold grey.
const categoryStyles = "text-[13px] font-semibold text-muted-foreground";

// Spacing between the details' parts.
const titleSpacing = "mt-1";
const priceSpacing = "mt-3";
const stockSpacing = "mt-1";
const optionsSpacing = "mt-6";
const quantityBlock = "mt-6";
const actionsSpacing = "mt-6";
const descriptionSpacing = "mt-8 border-t border-border pt-6";

// The quantity's label above its control.
const quantityLabelStyles = "mb-2.5 text-sm font-semibold text-foreground";

// "More from..." 64px under the product, and the footer 64px under that.
const relatedSpacing = "mt-16";
const footerSpacing = "mt-16";

export function ProductDetailsAssembly({
  store,
  product,
  related,
}: ProductDetailsAssemblyProps) {
  const router = useRouter();
  const cart = useStoreCart();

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
  const line: StorefrontCartLine = {
    id: cartLineId(product.slug, variantName),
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

  // A related card's add to cart button: the same rule as the store page
  // (SV9). A product with options opens its page; any other goes in.
  function handleAddRelated(card: MarketplaceProduct) {
    const relatedProduct = productForCard(store, related, card);
    if (relatedProduct === undefined) {
      return;
    }
    if (relatedProduct.optionGroups.length > 0 && card.href !== undefined) {
      router.push(card.href);
      return;
    }
    cart.addLine(singleItemLine(relatedProduct));
  }

  return (
    <>
      <StoreNavbar store={store} />

      <main>
        <PageContainer>
          <Breadcrumbs
            items={[{ label: store.name, href: storefrontHref(store) }]}
            current={product.name}
            className={breadcrumbSpacing}
          />

          <div className={productLayout}>
            <ProductGallery photos={photos} productName={product.name} />

            <div className={detailsColumn}>
              <p className={categoryStyles}>{product.category}</p>
              <ProductDetailTitle className={titleSpacing}>{product.name}</ProductDetailTitle>
              <ProductDetailPrice
                currentPrice={price.current}
                originalPrice={price.original}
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

              <div className={quantityBlock}>
                {/* Seen only: the control is already named "Quantity" for
                    screen readers, so this would be read twice. */}
                <p aria-hidden="true" className={quantityLabelStyles}>
                  Quantity
                </p>
                <QuantityControl
                  value={quantity}
                  onChange={setQuantity}
                  max={largestQuantity}
                  label="Quantity"
                />
              </div>

              <ProductDetailActions
                store={store}
                line={line}
                unavailableReason={unavailableReason}
                className={actionsSpacing}
              />

              <ProductDetailDescription className={descriptionSpacing}>
                {product.description}
              </ProductDetailDescription>
            </div>
          </div>

          <RelatedProducts
            products={related.map((relatedProduct) => toProductCard(store, relatedProduct))}
            storeName={store.name}
            onAddProduct={handleAddRelated}
            className={relatedSpacing}
          />
        </PageContainer>
      </main>

      <StoreFooter store={store} className={footerSpacing} />
    </>
  );
}
