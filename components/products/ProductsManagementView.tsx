"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useVendorCategories } from "@/components/categories/useVendorCategories";
import {
  useDashboardHref,
  useVendorDashboard,
} from "@/components/dashboard/VendorDashboardProvider";
import { DeleteProductDialog } from "@/components/products/DeleteProductDialog";
import { ProductListNotice, type ProductNotice } from "@/components/products/ProductListNotice";
import { ProductListPages } from "@/components/products/ProductListPages";
import { ProductSelectionBar } from "@/components/products/ProductSelectionBar";
import { ProductsPageHeader } from "@/components/products/ProductsPageHeader";
import { ProductStatusTabs } from "@/components/products/ProductStatusTabs";
import { ProductTable } from "@/components/products/ProductTable";
import { ProductToolbar } from "@/components/products/ProductToolbar";
import { useVendorProducts } from "@/components/products/useVendorProducts";
import { downloadTextFile } from "@/lib/download-file";
import {
  changeStatus,
  copyProduct,
  countByStatus,
  filterVendorProducts,
  missingToPublish,
  noProductFilters,
  productsAsCsv,
  sortVendorProducts,
  type ProductFilters,
  type ProductOrder,
} from "@/lib/product-list";
import type { ProductListActions, VendorProduct } from "@/lib/types";

// The dashboard's Products page (Phase 8, rebuilt in 18.1): the vendor finds,
// sorts, publishes, copies, downloads and deletes products, one at a time or
// several together.
//
// Client Component: it keeps the filters and the chosen products. The
// products themselves are shared with the add and edit pages
// (useVendorProducts), and go back to the sample ones after a refresh.

const productsPerPage = 25;

/** Now, as a product's updatedAt. */
function rightNow(): string {
  return new Date().toISOString();
}

/** "“Ankara Dress” is" for one product, "3 products are" for several. */
function subjectOf(products: VendorProduct[]): string {
  const [first] = products;
  if (products.length === 1 && first !== undefined) {
    return `“${first.name}” is`;
  }
  return `${products.length} products are`;
}

/** Why some products could not be published. */
function notReadyText(notReady: VendorProduct[]): string {
  const [first] = notReady;
  if (notReady.length === 1 && first !== undefined) {
    return `“${first.name}” needs ${missingToPublish(first)} before it can be published.`;
  }
  return `${notReady.length} products need a category or a price before they can be published.`;
}

export function ProductsManagementView() {
  const { business } = useVendorDashboard();
  const dashboardHref = useDashboardHref();
  const { products, setProducts } = useVendorProducts();
  const { categories } = useVendorCategories();
  const [filters, setFilters] = useState<ProductFilters>(noProductFilters);
  const [order, setOrder] = useState<ProductOrder>("newest");
  const [page, setPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState<ReadonlySet<string>>(new Set());
  const [idsToDelete, setIdsToDelete] = useState<string[]>([]);
  const [notice, setNotice] = useState<ProductNotice>();
  const messageArea = useRef<HTMLDivElement>(null);

  // The category being shown may have been renamed or deleted meanwhile.
  const filtersByName = filters.category !== "all" && filters.category !== "";
  if (filtersByName && !categories.some(({ name }) => name === filters.category)) {
    setFilters({ ...filters, category: "all" });
  }

  // ── What is showing ────────────────────────────────────────

  const found = sortVendorProducts(filterVendorProducts(products, filters), order);
  const pageCount = Math.max(1, Math.ceil(found.length / productsPerPage));
  const shownPage = Math.min(page, pageCount);
  const firstIndex = (shownPage - 1) * productsPerPage;
  const shown = found.slice(firstIndex, firstIndex + productsPerPage);

  // A chosen product that the filters hide is left alone.
  const selected = found.filter(({ id }) => selectedIds.has(id));
  const productsToDelete = products.filter(({ id }) => idsToDelete.includes(id));

  const isFiltered =
    filters.query.trim() !== "" ||
    filters.category !== "all" ||
    filters.status !== "all" ||
    filters.stock !== "all";

  // Next.js keeps this page while the vendor is on another one: an old
  // message shouldn't be here when they come back.
  useLayoutEffect(() => {
    return () => setNotice(undefined);
  }, []);

  // The button that was pressed may be gone, e.g. a deleted product's menu.
  // The keyboard then goes on from the message instead of the top of the page.
  useEffect(() => {
    if (notice !== undefined && document.activeElement === document.body) {
      messageArea.current?.focus({ preventScroll: true });
    }
  }, [notice]);

  // ── Changes ────────────────────────────────────────────────

  function changeFilters(changed: Partial<ProductFilters>) {
    setFilters({ ...filters, ...changed });
    setPage(1);
  }

  function clearFilters() {
    changeFilters(noProductFilters);
  }

  function select(chosen: VendorProduct[], isSelected: boolean) {
    const nextIds = new Set(selectedIds);
    for (const { id } of chosen) {
      if (isSelected) {
        nextIds.add(id);
      } else {
        nextIds.delete(id);
      }
    }
    setSelectedIds(nextIds);
    setNotice(undefined);
  }

  function clearSelection() {
    setSelectedIds(new Set());
  }

  function setStatusOf(chosen: VendorProduct[], status: "published" | "draft") {
    const ids = chosen.map(({ id }) => id);
    const { products: nextProducts, changed, notReady } = changeStatus(
      products,
      ids,
      status,
      rightNow(),
    );
    setProducts(nextProducts);

    const result = status === "published" ? "published" : "unpublished";
    const messages: string[] = [];
    if (changed.length > 0) {
      messages.push(`${subjectOf(changed)} ${result}.`);
    }
    if (notReady.length > 0) {
      messages.push(notReadyText(notReady));
    }
    if (messages.length === 0) {
      messages.push(`${subjectOf(chosen)} already ${result}.`);
    }
    clearSelection();
    setNotice({ text: messages.join(" "), isWarning: notReady.length > 0 });
  }

  function copy(product: VendorProduct) {
    const newProduct = copyProduct(products, product, rightNow());
    setProducts([newProduct, ...products]);
    setNotice({
      text: `“${product.name}” is copied. The copy is a draft.`,
      link: {
        label: "Edit the copy",
        href: dashboardHref(`/products/${newProduct.id}/edit`),
      },
    });
  }

  function deleteChosen() {
    setProducts(products.filter(({ id }) => !idsToDelete.includes(id)));
    clearSelection();
    setNotice({ text: `${subjectOf(productsToDelete)} deleted.` });
  }

  function download(chosen: VendorProduct[]) {
    const today = rightNow().slice(0, 10);
    downloadTextFile(
      `${business.storeSlug}-products-${today}.csv`,
      productsAsCsv(chosen),
      "text/csv;charset=utf-8",
    );
    clearSelection();
    setNotice({ text: `${subjectOf(chosen)} downloaded. The file opens in Excel or Google Sheets.` });
  }

  const rowActions: ProductListActions = {
    onSelect: (product, isSelected) => select([product], isSelected),
    onTogglePublish: (product) =>
      setStatusOf([product], product.status === "published" ? "draft" : "published"),
    onCopy: copy,
    onDelete: (product) => setIdsToDelete([product.id]),
  };

  return (
    <div>
      <ProductsPageHeader
        totalCount={products.length}
        onDownload={found.length > 0 ? () => download(found) : undefined}
      />

      <section
        aria-label="Product list"
        className="mt-5 overflow-hidden rounded-xl border border-border bg-surface"
      >
        <ProductStatusTabs
          value={filters.status}
          counts={countByStatus(products)}
          onChange={(status) => changeFilters({ status })}
        />
        <ProductToolbar
          filters={filters}
          onFiltersChange={changeFilters}
          order={order}
          onOrderChange={(nextOrder) => {
            setOrder(nextOrder);
            setPage(1);
          }}
          onReset={isFiltered ? clearFilters : undefined}
        />
        <ProductTable
          products={shown}
          selectedIds={selectedIds}
          onSelectAll={(isSelected) => select(shown, isSelected)}
          actions={rowActions}
          onReset={isFiltered ? clearFilters : undefined}
        />
        {pageCount > 1 && (
          <ProductListPages
            first={firstIndex + 1}
            last={firstIndex + shown.length}
            total={found.length}
            onPrevious={() => setPage(shownPage - 1)}
            onNext={() => setPage(shownPage + 1)}
          />
        )}
      </section>

      {/* Stays at the bottom of the screen while the list scrolls. */}
      <div className="sticky bottom-3 z-10 mt-4 sm:bottom-5">
        {selected.length > 0 && (
          <ProductSelectionBar
            count={selected.length}
            onPublish={() => setStatusOf(selected, "published")}
            onUnpublish={() => setStatusOf(selected, "draft")}
            onDownload={() => download(selected)}
            onDelete={() => setIdsToDelete(selected.map(({ id }) => id))}
            onClear={clearSelection}
          />
        )}
        <div ref={messageArea} role="status" tabIndex={-1} className="rounded-xl">
          {notice !== undefined && selected.length === 0 && (
            <ProductListNotice notice={notice} onClose={() => setNotice(undefined)} />
          )}
        </div>
      </div>

      <DeleteProductDialog
        open={idsToDelete.length > 0}
        productNames={productsToDelete.map(({ name }) => name)}
        onClose={() => setIdsToDelete([])}
        onConfirmDelete={deleteChosen}
      />
    </div>
  );
}
