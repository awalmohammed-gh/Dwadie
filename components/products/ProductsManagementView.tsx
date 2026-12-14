"use client";

import { useMemo, useState } from "react";
import { DeleteProductDialog } from "@/components/products/DeleteProductDialog";
import { ProductTable } from "@/components/products/ProductTable";
import { ProductToolbar } from "@/components/products/ProductToolbar";
import { ProductsPageHeader } from "@/components/products/ProductsPageHeader";
import { filterVendorProducts, sampleVendorProducts } from "@/lib/products";
import type {
  ProductAvailabilityFilterValue,
  ProductStatusFilterValue,
  VendorProduct,
} from "@/lib/types";

type ProductsManagementViewProps = {
  initialProducts?: VendorProduct[];
};

export function ProductsManagementView({
  initialProducts = sampleVendorProducts,
}: ProductsManagementViewProps) {
  const [products, setProducts] = useState<VendorProduct[]>(initialProducts);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState<ProductStatusFilterValue>("all");
  const [availability, setAvailability] =
    useState<ProductAvailabilityFilterValue>("all");
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);

  const filteredProducts = useMemo(
    () =>
      filterVendorProducts(products, {
        query,
        category,
        status,
        availability,
      }),
    [products, query, category, status, availability],
  );

  const isFiltered =
    query.trim() !== "" ||
    category !== "all" ||
    status !== "all" ||
    availability !== "all";

  const productPendingDelete =
    pendingDeleteId !== null
      ? products.find((item) => item.id === pendingDeleteId)
      : undefined;

  function handleResetFilters() {
    setQuery("");
    setCategory("all");
    setStatus("all");
    setAvailability("all");
  }

  function handleTogglePublish(productId: string) {
    setProducts((prev) =>
      prev.map((item) =>
        item.id === productId
          ? {
              ...item,
              status: item.status === "published" ? "draft" : "published",
            }
          : item,
      ),
    );
  }

  function handleConfirmDelete() {
    if (pendingDeleteId === null) return;
    setProducts((prev) => prev.filter((item) => item.id !== pendingDeleteId));
    setPendingDeleteId(null);
  }

  return (
    <div className="flex flex-col gap-5">
      <ProductsPageHeader
        totalCount={products.length}
        filteredCount={filteredProducts.length}
      />

      <ProductToolbar
        query={query}
        onQueryChange={setQuery}
        category={category}
        onCategoryChange={setCategory}
        status={status}
        onStatusChange={setStatus}
        availability={availability}
        onAvailabilityChange={setAvailability}
        onResetFilters={handleResetFilters}
      />

      <ProductTable
        products={filteredProducts}
        isFiltered={isFiltered}
        onResetFilters={handleResetFilters}
        onTogglePublish={handleTogglePublish}
        onDeleteRequest={(id) => setPendingDeleteId(id)}
      />

      <DeleteProductDialog
        open={productPendingDelete !== undefined}
        productName={productPendingDelete?.name ?? "this product"}
        onClose={() => setPendingDeleteId(null)}
        onConfirmDelete={handleConfirmDelete}
      />
    </div>
  );
}
