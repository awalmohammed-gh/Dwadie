"use client";

import { useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { shopByInterests } from "@/lib/marketplace";
import type { HomeBusinessCard, HomeCategoryId, HomeProduct } from "@/lib/types";
import { MarketplaceBagDrawer } from "./MarketplaceBagDrawer";
import { MarketplaceBusinessCard } from "./MarketplaceBusinessCard";
import { MarketplaceCategoryBar } from "./MarketplaceCategoryBar";
import { MarketplaceFooter } from "./MarketplaceFooter";
import { MarketplaceHeader } from "./MarketplaceHeader";
import { MarketplaceHeroBanner } from "./MarketplaceHeroBanner";
import { MarketplaceInterestGrid } from "./MarketplaceInterestGrid";
import { MarketplaceProductCard } from "./MarketplaceProductCard";
import { MarketplaceSectionHeader } from "./MarketplaceSectionHeader";
import { MarketplaceSellerBanner } from "./MarketplaceSellerBanner";
import { MarketplaceTrustStrip } from "./MarketplaceTrustStrip";

type BagEntry = {
  product: HomeProduct;
  quantity: number;
};

// The homepage's businesses and products, built from the stores' own data
// on the server (app/page.tsx, lib/marketplace-listings.ts, 16.37).
type MarketplaceClientProps = {
  featuredBusinesses: HomeBusinessCard[];
  moreBusinesses: HomeBusinessCard[];
  shopProducts: HomeProduct[];
  recentlyAddedProducts: HomeProduct[];
  moreProductsToExplore: HomeProduct[];
};

export function MarketplaceClient({
  featuredBusinesses,
  moreBusinesses,
  shopProducts,
  recentlyAddedProducts,
  moreProductsToExplore,
}: MarketplaceClientProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("All of Ghana");
  const [selectedCategory, setSelectedCategory] =
    useState<HomeCategoryId>("All");
  const [bagItems, setBagItems] = useState<BagEntry[]>([]);
  const [bagOpen, setBagOpen] = useState(false);

  const isFiltered =
    searchQuery.trim() !== "" ||
    selectedCategory !== "All" ||
    selectedLocation !== "All of Ghana";

  const filteredBusinesses = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const allBusinesses = [...featuredBusinesses, ...moreBusinesses];
    return allBusinesses.filter((biz) => {
      const matchesCategory =
        selectedCategory === "All" || biz.category === selectedCategory;
      const matchesLocation =
        selectedLocation === "All of Ghana" ||
        biz.location === selectedLocation;
      const matchesQuery =
        query === "" ||
        biz.name.toLowerCase().includes(query) ||
        biz.tagline.toLowerCase().includes(query) ||
        biz.location.toLowerCase().includes(query);
      return matchesCategory && matchesLocation && matchesQuery;
    });
  }, [featuredBusinesses, moreBusinesses, searchQuery, selectedCategory, selectedLocation]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const allProducts = [
      ...shopProducts,
      ...recentlyAddedProducts,
      ...moreProductsToExplore,
    ];
    return allProducts.filter((prod) => {
      const matchesCategory =
        selectedCategory === "All" || prod.category === selectedCategory;
      const matchesLocation =
        selectedLocation === "All of Ghana" ||
        prod.location === selectedLocation;
      const matchesQuery =
        query === "" ||
        prod.name.toLowerCase().includes(query) ||
        prod.vendorName.toLowerCase().includes(query) ||
        prod.category.toLowerCase().includes(query);
      return matchesCategory && matchesLocation && matchesQuery;
    });
  }, [
    shopProducts,
    recentlyAddedProducts,
    moreProductsToExplore,
    searchQuery,
    selectedCategory,
    selectedLocation,
  ]);

  const totalBagCount = bagItems.reduce((acc, item) => acc + item.quantity, 0);

  function handleAddToBag(product: HomeProduct) {
    setBagItems((prev) => {
      const existing = prev.find((entry) => entry.product.id === product.id);
      if (existing) {
        return prev.map((entry) =>
          entry.product.id === product.id
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry,
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  }

  function handleUpdateQuantity(productId: string, delta: number) {
    setBagItems((prev) =>
      prev
        .map((entry) =>
          entry.product.id === productId
            ? { ...entry, quantity: entry.quantity + delta }
            : entry,
        )
        .filter((entry) => entry.quantity > 0),
    );
  }

  function handleRemoveItem(productId: string) {
    setBagItems((prev) =>
      prev.filter((entry) => entry.product.id !== productId),
    );
  }

  function handleResetFilters() {
    setSearchQuery("");
    setSelectedCategory("All");
    setSelectedLocation("All of Ghana");
  }

  function handleSelectInterest(
    category: Exclude<HomeCategoryId, "All">,
  ) {
    setSelectedCategory(category);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div id="top" className="flex min-h-full flex-col bg-[#fafaf7]">
      <MarketplaceHeader
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedLocation={selectedLocation}
        onLocationChange={setSelectedLocation}
        bagCount={totalBagCount}
        onOpenBag={() => setBagOpen(true)}
      />

      <MarketplaceCategoryBar
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      <main className="flex flex-1 flex-col">
        {!isFiltered ? (
          <>
            <MarketplaceHeroBanner />

            {/* 1. Discover businesses */}
            <section
              id="discover-businesses"
              aria-labelledby="discover-businesses-heading"
              className="scroll-mt-20 pt-5 pb-4"
            >
              <PageContainer>
                <MarketplaceSectionHeader
                  id="discover-businesses-heading"
                  title="Discover businesses"
                  actionLabel="View all businesses"
                  actionHref="#more-businesses"
                />
                <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {featuredBusinesses.map((business) => (
                    <MarketplaceBusinessCard
                      key={business.id}
                      business={business}
                    />
                  ))}
                </div>
              </PageContainer>
            </section>

            {/* 2. Shop products */}
            <section
              id="shop-products"
              aria-labelledby="shop-products-heading"
              className="scroll-mt-20 py-5"
            >
              <PageContainer>
                <MarketplaceSectionHeader
                  id="shop-products-heading"
                  title="Shop products"
                  actionLabel="View all products"
                  actionHref="/marketplace"
                />
                <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                  {shopProducts.map((product) => (
                    <MarketplaceProductCard
                      key={product.id}
                      product={product}
                      onAddToBag={handleAddToBag}
                    />
                  ))}
                </div>
              </PageContainer>
            </section>

            {/* 3. Recently added products */}
            <section
              id="recently-added"
              aria-labelledby="recently-added-heading"
              className="scroll-mt-20 py-5"
            >
              <PageContainer>
                <MarketplaceSectionHeader
                  id="recently-added-heading"
                  title="Recently added products"
                  actionLabel="View all products"
                  actionHref="/marketplace"
                />
                <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                  {recentlyAddedProducts.map((product) => (
                    <MarketplaceProductCard
                      key={product.id}
                      product={product}
                      onAddToBag={handleAddToBag}
                    />
                  ))}
                </div>
              </PageContainer>
            </section>

            {/* 4. More businesses to discover */}
            <section
              id="more-businesses"
              aria-labelledby="more-businesses-heading"
              className="scroll-mt-20 py-5"
            >
              <PageContainer>
                <MarketplaceSectionHeader
                  id="more-businesses-heading"
                  title="More businesses to discover"
                  actionLabel="View all businesses"
                  actionHref="#discover-businesses"
                />
                <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {moreBusinesses.map((business) => (
                    <MarketplaceBusinessCard
                      key={business.id}
                      business={business}
                    />
                  ))}
                </div>
              </PageContainer>
            </section>

            {/* 5. Shop by interest */}
            <section
              id="shop-by-interest"
              aria-labelledby="shop-by-interest-heading"
              className="scroll-mt-20 py-5"
            >
              <PageContainer>
                <MarketplaceSectionHeader
                  id="shop-by-interest-heading"
                  title="Shop by interest"
                />
                <MarketplaceInterestGrid
                  interests={shopByInterests}
                  onSelectInterest={handleSelectInterest}
                />
              </PageContainer>
            </section>

            {/* 6. More products to explore */}
            <section
              id="more-products"
              aria-labelledby="more-products-heading"
              className="scroll-mt-20 py-5"
            >
              <PageContainer>
                <MarketplaceSectionHeader
                  id="more-products-heading"
                  title="More products to explore"
                  actionLabel="View all products"
                  actionHref="/marketplace"
                />
                <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                  {moreProductsToExplore.map((product) => (
                    <MarketplaceProductCard
                      key={product.id}
                      product={product}
                      onAddToBag={handleAddToBag}
                    />
                  ))}
                </div>
              </PageContainer>
            </section>
          </>
        ) : (
          /* Active Filtered Results View */
          <section aria-label="Filtered marketplace results" className="py-6">
            <PageContainer>
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-surface px-4 py-3">
                <p className="text-xs text-muted-foreground sm:text-sm">
                  Showing{" "}
                  <strong className="font-semibold text-foreground">
                    {filteredBusinesses.length}
                  </strong>{" "}
                  {filteredBusinesses.length === 1 ? "business" : "businesses"}{" "}
                  and{" "}
                  <strong className="font-semibold text-foreground">
                    {filteredProducts.length}
                  </strong>{" "}
                  {filteredProducts.length === 1 ? "product" : "products"}
                  {selectedCategory !== "All" && (
                    <>
                      {" "}
                      in{" "}
                      <strong className="font-semibold text-primary">
                        {selectedCategory}
                      </strong>
                    </>
                  )}
                  {selectedLocation !== "All of Ghana" && (
                    <>
                      {" "}
                      ·{" "}
                      <strong className="font-semibold text-primary">
                        {selectedLocation}
                      </strong>
                    </>
                  )}
                  {searchQuery.trim() !== "" && (
                    <>
                      {" "}
                      matching &ldquo;
                      <strong className="font-semibold text-foreground">
                        {searchQuery.trim()}
                      </strong>
                      &rdquo;
                    </>
                  )}
                </p>

                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-primary transition-colors hover:bg-muted"
                >
                  <RotateCcw className="size-3.5" />
                  Reset filters
                </button>
              </div>

              {filteredBusinesses.length > 0 && (
                <div className="mt-7">
                  <MarketplaceSectionHeader title="Matching businesses" />
                  <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {filteredBusinesses.map((business) => (
                      <MarketplaceBusinessCard
                        key={business.id}
                        business={business}
                      />
                    ))}
                  </div>
                </div>
              )}

              {filteredProducts.length > 0 && (
                <div className="mt-8">
                  <MarketplaceSectionHeader title="Matching products" />
                  <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                    {filteredProducts.map((product) => (
                      <MarketplaceProductCard
                        key={product.id}
                        product={product}
                        onAddToBag={handleAddToBag}
                      />
                    ))}
                  </div>
                </div>
              )}

              {filteredBusinesses.length === 0 &&
                filteredProducts.length === 0 && (
                  <div className="mt-8 rounded-2xl border border-border bg-surface py-14 text-center">
                    <p className="font-heading text-base font-bold text-foreground">
                      No matching shops or products found
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Try clearing your filters or searching for another item.
                    </p>
                    <button
                      type="button"
                      onClick={handleResetFilters}
                      className="mt-4 inline-flex h-9 items-center justify-center rounded-lg bg-primary px-4 text-xs font-semibold text-surface hover:bg-primary-hover"
                    >
                      Show all marketplace items
                    </button>
                  </div>
                )}
            </PageContainer>
          </section>
        )}

        {/* 7. Trust & WhatsApp Order Info Strip */}
        <section aria-label="How shopping on Dwadie works" className="pt-6 pb-4">
          <PageContainer>
            <MarketplaceTrustStrip />
          </PageContainer>
        </section>

        {/* 8. Grow Your Business on Dwadie Banner */}
        <section aria-label="Sell on Dwadie" className="pt-4 pb-12">
          <PageContainer>
            <MarketplaceSellerBanner />
          </PageContainer>
        </section>
      </main>

      <MarketplaceFooter />

      <MarketplaceBagDrawer
        open={bagOpen}
        items={bagItems}
        onClose={() => setBagOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearBag={() => setBagItems([])}
      />
    </div>
  );
}
