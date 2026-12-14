"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { allCategories } from "@/components/marketplace/MarketplaceCategories";
import { ResultsSummary } from "@/components/marketplace/ResultsSummary";
import { PageContainer } from "@/components/layout/PageContainer";
import { useStoreCart } from "@/components/storefront/StoreCartProvider";
import { StoreCategoryList } from "@/components/storefront/StoreCategoryList";
import { StoreCover } from "@/components/storefront/StoreCover";
import { StoreFooter } from "@/components/storefront/StoreFooter";
import { StoreNavbar } from "@/components/storefront/StoreNavbar";
import { StoreProductSearch } from "@/components/storefront/StoreProductSearch";
import { StoreProductsGrid } from "@/components/storefront/StoreProductsGrid";
import { StoreProfileHeader } from "@/components/storefront/StoreProfileHeader";
import {
  productForCard,
  singleItemLine,
  toProductCard,
} from "@/lib/storefront";
import type {
  MarketplaceProduct,
  StorefrontStore,
  VendorProduct,
} from "@/lib/types";

// A store's home page (10.28, SV18): the approved storefront parts in
// order, and nothing new.
//
//   StoreNavbar          logo and name, links, search, cart (10.1 to 10.3)
//   StoreCover           the wide photo (10.4)
//   StoreProfileHeader   picture, name, town, WhatsApp, about (10.5 to 10.11)
//   Products             search (10.13), category pills (10.12), the count
//                        (4.24) and the grid (10.14)
//   StoreFooter          contact, social links, Dwadie line (10.26, 10.27)
//
// Client Component: it keeps the chosen category and the search text, and
// adds to the cart.

type StorefrontAssemblyProps = {
  store: StorefrontStore;
  /** The store's visible products (storefrontProducts). */
  products: VendorProduct[];
  /** The category pills (storefrontCategories). */
  categories: string[];
};

// ── Styles ───────────────────────────────────────────────────

// 64px between the products and the footer.
const footerSpacing = "mt-16";

// The profile header sits straight under the cover.
const profileSpacing = "pb-2";

// The products section: 40px under the profile header. scroll-mt-20: the
// navbar's Products and search links land here without the sticky navbar
// covering the heading.
const productsSection = "mt-10 scroll-mt-20";

// The products heading: 20px bold, 24px from 640px.
const productsHeading =
  "font-heading text-xl font-bold tracking-[-0.01em] text-foreground sm:text-2xl";

// The search box under the heading, as wide as the page up to 480px.
const searchSpacing = "mt-4 max-w-120";

// The pills under the search box, then the count, then the grid.
const pillsSpacing = "mt-4";
const summarySpacing = "mt-4";
const gridSpacing = "mt-3";

// Whether a product matches the search text: its name, category or
// description contains it, ignoring capitals and outer spaces.
function matchesSearch(product: VendorProduct, query: string): boolean {
  const words = query.trim().toLowerCase();
  if (words === "") {
    return true;
  }
  const text = `${product.name} ${product.category} ${product.description}`;
  return text.toLowerCase().includes(words);
}

export function StorefrontAssembly({
  store,
  products,
  categories,
}: StorefrontAssemblyProps) {
  const router = useRouter();
  const cart = useStoreCart();

  const [category, setCategory] = useState(allCategories);
  const [query, setQuery] = useState("");

  // What the hidden status says after a card adds to the cart, so screen
  // reader users hear it worked: the badge on the cart button is silent.
  const [addedMessage, setAddedMessage] = useState("");

  // The products for the chosen pill and the search text.
  const shownProducts = products.filter((product) => {
    const inCategory = category === allCategories || product.category === category;
    return inCategory && matchesSearch(product, query);
  });

  // A card's add to cart button (SV9). A product with options (sizes)
  // opens its page, so the shopper picks one first; any other product
  // goes straight into the cart.
  function handleAddProduct(card: MarketplaceProduct) {
    const product = productForCard(store, products, card);
    if (product === undefined) {
      return;
    }

    if (product.optionGroups.length > 0 && card.href !== undefined) {
      router.push(card.href);
      return;
    }

    cart.addLine(singleItemLine(product));
    setAddedMessage(`Added ${product.name} to your cart.`);
  }

  let searchText: string | undefined;
  if (query.trim() !== "") {
    searchText = query.trim();
  }

  return (
    <>
      <StoreNavbar store={store} />

      <main>
        <StoreCover src={store.coverSrc} />

        <PageContainer>
          <StoreProfileHeader store={store} className={profileSpacing} />

          <section
            id="products"
            aria-labelledby="store-products-heading"
            className={productsSection}
          >
            <h2 id="store-products-heading" className={productsHeading}>
              Products
            </h2>

            <StoreProductSearch
              storeName={store.name}
              value={query}
              onChange={setQuery}
              className={searchSpacing}
            />

            <StoreCategoryList
              categories={categories}
              onCategoryChange={setCategory}
              className={pillsSpacing}
            />

            <ResultsSummary
              count={shownProducts.length}
              total={products.length}
              query={searchText}
              className={summarySpacing}
            />

            <StoreProductsGrid
              products={shownProducts.map((product) => toProductCard(store, product))}
              storeName={store.name}
              onAddProduct={handleAddProduct}
              className={gridSpacing}
            />
          </section>
        </PageContainer>
      </main>

      <StoreFooter store={store} className={footerSpacing} />

      {/* Always on the page, so the message is read when it changes. */}
      <p role="status" className="sr-only">
        {addedMessage}
      </p>
    </>
  );
}
