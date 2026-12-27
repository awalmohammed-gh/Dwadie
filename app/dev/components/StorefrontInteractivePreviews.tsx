"use client";

// Preview only, not part of the component library.
//
// The Phase 10 parts that keep state, on /dev/components: the navbar and its
// cart, categories, search, the product grid, the gallery, options,
// quantity, the buttons and related products. They all use Ama's Fashion's
// real cart (useCart, Phase 11), saved in this browser, so adding from any
// preview below updates the navbar's count and shows on /amasfashion/cart.

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/components/cart/useCart";
import { ProductDetailActions } from "@/components/storefront/ProductDetailActions";
import { ProductGallery } from "@/components/storefront/ProductGallery";
import { ProductThumbnail } from "@/components/storefront/ProductThumbnail";
import { QuantityControl } from "@/components/storefront/QuantityControl";
import { RelatedProducts } from "@/components/storefront/RelatedProducts";
import { StoreCategoryList } from "@/components/storefront/StoreCategoryList";
import { StoreNavbar } from "@/components/storefront/StoreNavbar";
import { StoreProductSearch } from "@/components/storefront/StoreProductSearch";
import { StoreProductsGrid } from "@/components/storefront/StoreProductsGrid";
import { VariantOption } from "@/components/storefront/VariantOption";
import { VariantSelector } from "@/components/storefront/VariantSelector";
import { Button } from "@/components/ui/Button";
import { cartItemId, largestQuantity } from "@/lib/cart";
import { layoutStyleFor } from "@/lib/store-business-types";
import { toStoreProductCard } from "@/lib/store-catalog";
import { storeShopHref } from "@/lib/store-website";
import {
  amasFashion,
  findStorefrontProduct,
  firstSelection,
  isValueAvailable,
  productForCard,
  productPhotos,
  productPrice,
  relatedProducts,
  singleCartItem,
  storefrontCategories,
  storefrontProducts,
  toProductCard,
  variantForSelection,
  type OptionSelection,
} from "@/lib/storefront";
import type {
  MarketplaceProduct,
  CartItem,
  VendorProduct,
} from "@/lib/types";
import {
  caseLabelStyles,
  caseStrip,
  casesGrid,
  previewNoteStyles,
  sectionDescriptionStyles,
  sectionStyles,
  sectionTitleStyles,
  wideFrame,
} from "./storefront-preview-styles";

// ── Styles ───────────────────────────────────────────────────

// The thumbnails in a row, 8px apart.
const thumbnailRow = "mt-6 flex gap-2";

// The gallery at a phone-like width.
const galleryWidth = "mt-6 w-full max-w-100";

// The option chips in a row, 8px apart, with their group's name above.
const chipFieldset = "mt-6";
const chipLegend = "mb-2.5 text-sm font-semibold text-foreground";
const chipRow = "flex flex-wrap gap-2";

// ── Placeholder content (preview only) ───────────────────────

// Three photos for the gallery. The sample products have one photo each,
// so the real pages show no thumbnails yet (SV13); these show how several
// look. Only the first is the dress.
const galleryPhotos = [
  "/images/landing/product-ankara-dress.jpg",
  "/images/marketplace/interest-fashion.jpg",
  "/images/marketplace/prod-smock-shirt.jpg",
];

// The chips for the single chip preview: S, M and L, with L unavailable.
const chipValues = ["S", "M", "L"];
const unavailableChip = "L";

/** One of the sample store's visible products. Preview only: it stops the
    preview with a clear message if the sample data changes. */
function sampleProduct(productSlug: string): VendorProduct {
  const product = findStorefrontProduct(amasFashion, productSlug);
  if (product === undefined) {
    throw new Error(`The sample store has no visible product "${productSlug}".`);
  }
  return product;
}

const ankaraDress = sampleProduct("ankara-dress");
const leatherSandals = sampleProduct("cross-strap-leather-sandals");

const storeProducts = storefrontProducts(amasFashion);
const storeCategories = storefrontCategories(amasFashion);
const storeProductCards = storeProducts.map((product) =>
  toProductCard(amasFashion, product),
);
const relatedCards = relatedProducts(amasFashion, ankaraDress, 4).map(
  (product) => toStoreProductCard(amasFashion, product),
);

export function StorefrontInteractivePreviews() {
  const router = useRouter();
  const cart = useCart(amasFashion.slug);

  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [shownThumbnail, setShownThumbnail] = useState(0);
  const [chosenChip, setChosenChip] = useState("M");
  const [selection, setSelection] = useState<OptionSelection>(() =>
    firstSelection(ankaraDress),
  );
  const [quantity, setQuantity] = useState(1);

  // The Ankara Dress with the size and quantity chosen in the previews
  // above it, as the product page builds it (10.29).
  const variant = variantForSelection(ankaraDress, selection);
  const variantName =
    variant?.name ??
    ankaraDress.optionGroups.map((group) => selection[group.name]).join(" / ");
  const dressLine: CartItem = {
    id: cartItemId(ankaraDress.slug, variantName),
    productSlug: ankaraDress.slug,
    productName: ankaraDress.name,
    variantName,
    unitPrice: productPrice(ankaraDress, variant).current,
    quantity,
    imageSrc: productPhotos(ankaraDress)[0],
  };

  let dressUnavailableReason: string | undefined;
  if (variant === undefined || !variant.available) {
    dressUnavailableReason = "This option is unavailable. Choose another.";
  }

  function chooseValue(groupName: string, value: string) {
    setSelection({ ...selection, [groupName]: value });
  }

  // A card's add to cart button, as on the store page (SV9): a product
  // with options opens its page; any other goes in the cart.
  function handleAddProduct(card: MarketplaceProduct) {
    const product = productForCard(amasFashion, storeProducts, card);
    if (product === undefined) {
      return;
    }
    if (product.optionGroups.length > 0 && card.href !== undefined) {
      router.push(card.href);
      return;
    }
    cart.addItem(singleCartItem(product));
  }

  // Fills the cart with two items, to see the count and the cart.
  function addSampleItems() {
    const earrings = sampleProduct("adinkra-earrings");
    cart.addItem(singleCartItem(earrings));
    cart.addItem({ ...dressLine, quantity: 2 });
  }

  return (
    <>
      <section id="store-navbar" className={sectionStyles}>
        <h2 className={sectionTitleStyles}>Store navbar and cart</h2>
        <p className={sectionDescriptionStyles}>
          White, 60px tall on phones and 68px from 1024px, and stays at the
          top while scrolling. The logo, the links from 768px, a search link
          and the cart link with its count, which opens the cart page. Every
          preview below adds to Ama&apos;s Fashion&apos;s real cart, saved in
          this browser.
        </p>
        <div className={wideFrame}>
          <StoreNavbar store={amasFashion} />
        </div>
        <div className="mt-4 flex flex-wrap gap-3">
          <Button variant="secondary" onClick={addSampleItems}>
            Add two sample items
          </Button>
          <Button variant="ghost" onClick={cart.clearCart}>
            Empty the cart
          </Button>
        </div>
      </section>

      <section id="store-category-list" className={sectionStyles}>
        <h2 className={sectionTitleStyles}>Store category list</h2>
        <p className={sectionDescriptionStyles}>
          The approved category pills with the store&apos;s own categories:
          only active ones with at least one product. Scrolls sideways on
          phones.
        </p>
        <StoreCategoryList
          categories={storeCategories}
          onCategoryChange={setCategory}
          className="mt-6"
        />
        <p className={previewNoteStyles}>Chosen: {category}</p>
      </section>

      <section id="store-search" className={sectionStyles}>
        <h2 className={sectionTitleStyles}>Store product search</h2>
        <p className={sectionDescriptionStyles}>
          46px tall, searching this store only. The list filters as you
          type; the cross clears it.
        </p>
        <StoreProductSearch
          storeName={amasFashion.name}
          value={query}
          onChange={setQuery}
          className="mt-6 max-w-120"
        />
        <p className={previewNoteStyles}>Typed: &quot;{query}&quot;</p>
      </section>

      <section id="store-products-grid" className={sectionStyles}>
        <h2 className={sectionTitleStyles}>Store products grid</h2>
        <p className={sectionDescriptionStyles}>
          The approved product cards and grid with the store&apos;s
          published products. A card&apos;s add button puts a product
          straight in the cart, or opens its page when it has sizes to
          choose.
        </p>
        <StoreProductsGrid
          products={storeProductCards}
          storeName={amasFashion.name}
          onAddProduct={handleAddProduct}
          className="mt-6"
        />
      </section>

      <section id="product-thumbnail" className={sectionStyles}>
        <h2 className={sectionTitleStyles}>Product thumbnail</h2>
        <p className={sectionDescriptionStyles}>
          64px square buttons. The chosen photo has a green border.
        </p>
        <div className={thumbnailRow}>
          {galleryPhotos.map((photo, index) => (
            <ProductThumbnail
              key={photo}
              src={photo}
              label={`Photo ${index + 1} of ${galleryPhotos.length}`}
              selected={index === shownThumbnail}
              onSelect={() => setShownThumbnail(index)}
            />
          ))}
        </div>
      </section>

      <section id="product-gallery" className={sectionStyles}>
        <h2 className={sectionTitleStyles}>Product gallery</h2>
        <p className={sectionDescriptionStyles}>
          The main photo with previous and next buttons, and the thumbnails
          under it. With one photo, only the photo shows. Placeholder photos:
          only the first is the dress.
        </p>
        <div className={casesGrid}>
          <div className={caseStrip}>
            <span className={caseLabelStyles}>Three photos</span>
            <ProductGallery
              photos={galleryPhotos}
              productName="Ankara Dress"
              className={galleryWidth}
            />
          </div>
          <div className={caseStrip}>
            <span className={caseLabelStyles}>One photo</span>
            <ProductGallery
              photos={productPhotos(ankaraDress)}
              productName="Ankara Dress"
              className={galleryWidth}
            />
          </div>
        </div>
      </section>

      <section id="variant-option" className={sectionStyles}>
        <h2 className={sectionTitleStyles}>Variant option</h2>
        <p className={sectionDescriptionStyles}>
          A 40px chip for one value. The chosen chip has a green border and a
          pale green fill. An unavailable value is crossed out and can&apos;t
          be chosen.
        </p>
        <fieldset className={chipFieldset}>
          <legend className={chipLegend}>Size: {chosenChip}</legend>
          <div className={chipRow}>
            {chipValues.map((value) => (
              <VariantOption
                key={value}
                name="preview-chip-size"
                value={value}
                checked={value === chosenChip}
                unavailable={value === unavailableChip}
                onSelect={() => setChosenChip(value)}
              />
            ))}
          </div>
        </fieldset>
      </section>

      <section id="variant-selector" className={sectionStyles}>
        <h2 className={sectionTitleStyles}>Variant selector</h2>
        <p className={sectionDescriptionStyles}>
          Each of the product&apos;s option groups with its name and the
          chosen value. The sample Ankara Dress: XL is unavailable. The size
          chosen here is used by the buttons below.
        </p>
        <VariantSelector
          groups={ankaraDress.optionGroups}
          selection={selection}
          onSelect={chooseValue}
          isValueAvailable={(groupName, value) =>
            isValueAvailable(ankaraDress, selection, groupName, value)
          }
          className="mt-6"
        />
      </section>

      <section id="quantity-control" className={sectionStyles}>
        <h2 className={sectionTitleStyles}>Quantity control</h2>
        <p className={sectionDescriptionStyles}>
          44px tall: minus, the number, plus. From 1 to {largestQuantity}; at
          either end its button greys out but keeps keyboard focus. The
          number chosen here is used by the buttons below.
        </p>
        <QuantityControl
          value={quantity}
          onChange={setQuantity}
          max={largestQuantity}
          className="mt-6"
        />
      </section>

      <section id="product-detail-actions" className={sectionStyles}>
        <h2 className={sectionTitleStyles}>Product detail actions</h2>
        <p className={sectionDescriptionStyles}>
          Add to cart, and an order on WhatsApp with the item already typed.
          When it can&apos;t be bought, the reason shows, Add to cart is off
          and WhatsApp asks when it is back.
        </p>
        <div className={casesGrid}>
          <div className={caseStrip}>
            <span className={caseLabelStyles}>
              Ankara Dress, with the size and quantity above
            </span>
            <ProductDetailActions
              store={amasFashion}
              line={dressLine}
              unavailableReason={dressUnavailableReason}
            />
          </div>
          <div className={caseStrip}>
            <span className={caseLabelStyles}>Out of stock (Leather Sandals)</span>
            <ProductDetailActions
              store={amasFashion}
              line={singleCartItem(leatherSandals)}
              unavailableReason="Out of stock"
            />
          </div>
        </div>
      </section>

      <section id="related-products" className={sectionStyles}>
        <h2 className={sectionTitleStyles}>Related products</h2>
        <p className={sectionDescriptionStyles}>
          Up to 4 more products from the same store, the same category
          first, on the cards of the store&apos;s own template.
        </p>
        <RelatedProducts
          cards={relatedCards}
          storeSlug={amasFashion.slug}
          storeName={amasFashion.name}
          shopHref={storeShopHref(amasFashion)}
          templateId="boutique"
          layoutStyle={layoutStyleFor("fashion")}
          className="mt-6"
        />
      </section>
    </>
  );
}
