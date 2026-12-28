"use client";

import { useState } from "react";
import { useVendorDashboard } from "@/components/dashboard/VendorDashboardProvider";
import { DeleteProductDialog } from "@/components/products/DeleteProductDialog";
import { DiscountPriceField } from "@/components/products/DiscountPriceField";
import { MobileProductRow } from "@/components/products/MobileProductRow";
import { ProductActionsMenu } from "@/components/products/ProductActionsMenu";
import { ProductAvailabilityControl } from "@/components/products/ProductAvailabilityControl";
import { ProductCategorySelector } from "@/components/products/ProductCategorySelector";
import { ProductDescriptionField } from "@/components/products/ProductDescriptionField";
import { ProductForm } from "@/components/products/ProductForm";
import { ProductFormActions } from "@/components/products/ProductFormActions";
import { ProductImageGalleryEditor } from "@/components/products/ProductImageGalleryEditor";
import { ProductNameField } from "@/components/products/ProductNameField";
import { ProductPreview } from "@/components/products/ProductPreview";
import { ProductPriceField } from "@/components/products/ProductPriceField";
import { ProductPublishingControl } from "@/components/products/ProductPublishingControl";
import { ProductSlugField } from "@/components/products/ProductSlugField";
import { ProductStatusBadge } from "@/components/products/ProductStatusBadge";
import { ProductTable } from "@/components/products/ProductTable";
import { ProductTableThumbnail } from "@/components/products/ProductTableThumbnail";
import { ProductToolbar } from "@/components/products/ProductToolbar";
import { ProductsPageHeader } from "@/components/products/ProductsPageHeader";
import { VariantNameField } from "@/components/products/VariantNameField";
import { VariantRow } from "@/components/products/VariantRow";
import { VariantValueInput } from "@/components/products/VariantValueInput";
import { Button } from "@/components/ui/Button";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { productToFormValues } from "@/lib/product-form";
import {
  filterVendorProducts,
  noProductFilters,
  type ProductFilters,
  type ProductOrder,
} from "@/lib/product-list";
import { sampleVendorProducts } from "@/lib/products";
import type {
  ProductFormOption,
  ProductListActions,
  VendorProductAvailability,
  VendorProductImage,
  VendorProductStatus,
} from "@/lib/types";

export function ProductManagementPreviews() {
  const { business, categoryKinds } = useVendorDashboard();
  const firstProduct = sampleVendorProducts[0]!;

  // Toolbar + table preview state (8.1 - 8.14)
  const [filters, setFilters] = useState<ProductFilters>(noProductFilters);
  const [order, setOrder] = useState<ProductOrder>("newest");

  // Individual field preview state (8.15 - 8.31)
  const [name, setName] = useState(firstProduct.name);
  const [slug, setSlug] = useState(firstProduct.slug);
  const [description, setDescription] = useState(firstProduct.description);
  const [selectedCategory, setSelectedCategory] = useState(
    firstProduct.category,
  );
  const [price, setPrice] = useState("248");
  const [discountPrice, setDiscountPrice] = useState("220");
  const [images, setImages] = useState<VendorProductImage[]>(
    firstProduct.images,
  );
  const [availControl, setAvailControl] =
    useState<VendorProductAvailability>("in_stock");
  const [pubControl, setPubControl] =
    useState<VendorProductStatus>("published");
  const [optionName, setOptionName] = useState("Size");
  const [optionValues, setOptionValues] = useState(["S", "M", "L"]);
  const [option, setOption] = useState<ProductFormOption>({
    id: "preview-var-m",
    name: "Medium / Gold",
    price: "",
    available: true,
    stock: "4",
  });
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [activeAssembly, setActiveAssembly] = useState<"none" | "add" | "edit">(
    "none",
  );

  const filtered = filterVendorProducts(sampleVendorProducts, filters);
  const actions: ProductListActions = {
    onSelect: () => {},
    onTogglePublish: () => {},
    onCopy: () => {},
    onDelete: () => setDeleteOpen(true),
  };

  return (
    <section
      id="phase-8-product-management"
      aria-labelledby="phase-8-heading"
      className="mt-16 border-t border-border pt-12"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-wider text-primary uppercase">
            Phase 8
          </p>
          <h2
            id="phase-8-heading"
            className="mt-1 font-heading text-2xl font-bold text-foreground"
          >
            Product management (8.1 to 8.33)
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Product list header, toolbar filters, table &amp; mobile rows, form
            fields, image gallery, variants, live preview, delete modal, and
            full add/edit assemblies.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <ButtonLink href="/dashboard/products" variant="outline">
            Open /dashboard/products
          </ButtonLink>
          <ButtonLink href="/dashboard/products/new" variant="primary">
            Open /dashboard/products/new
          </ButtonLink>
        </div>
      </div>

      {/* 8.1 - 8.14: Header, Toolbar, Table, Badges, Thumbnails, Mobile Row */}
      <div className="mt-8 flex flex-col gap-5 rounded-xl bg-background p-4 sm:p-6">
        <ProductsPageHeader
          totalCount={sampleVendorProducts.length}
        />

        <div className="overflow-hidden rounded-xl border border-border bg-surface">
          <ProductToolbar
            filters={filters}
            onFiltersChange={(changed) => setFilters({ ...filters, ...changed })}
            order={order}
            onOrderChange={setOrder}
          />
          <ProductTable
            products={filtered}
            selectedIds={new Set()}
            onSelectAll={() => {}}
            actions={actions}
            onReset={() => setFilters(noProductFilters)}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 pt-2 md:grid-cols-2">
          <div className="rounded-xl border border-border bg-surface p-4">
            <p className="mb-3 text-xs font-semibold text-muted-foreground uppercase">
              8.9 Thumbnail · 8.10 Status Badges · 8.11 Actions Menu
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <ProductTableThumbnail src={firstProduct.images[0]?.url} />
              <ProductTableThumbnail />
              <ProductStatusBadge status="published" />
              <ProductStatusBadge status="draft" />
              <ProductStatusBadge status="archived" />
              <ProductActionsMenu product={firstProduct} actions={actions} />
            </div>
          </div>

          <div className="rounded-xl border border-border bg-surface">
            <p className="border-b border-border px-4 py-2 text-xs font-semibold text-muted-foreground uppercase">
              8.14 MobileProductRow (compact view)
            </p>
            <ul role="list">
              <MobileProductRow product={firstProduct} isSelected={false} actions={actions} />
            </ul>
          </div>
        </div>
      </div>

      {/* 8.15 - 8.31: Form Fields, Gallery, Variants, Preview, Actions & Delete Modal */}
      <div className="mt-8 grid grid-cols-1 items-start gap-6 rounded-xl bg-background p-4 sm:p-6 lg:grid-cols-12">
        <div className="flex flex-col gap-5 rounded-xl border border-border bg-surface p-5 lg:col-span-8">
          <ProductNameField value={name} onChange={setName} />
          <ProductSlugField value={slug} onChange={setSlug} />
          <ProductCategorySelector
            value={selectedCategory}
            onChange={setSelectedCategory}
          />
          <ProductDescriptionField
            value={description}
            onChange={setDescription}
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <ProductPriceField value={price} onChange={setPrice} />
            <DiscountPriceField
              value={discountPrice}
              regularPrice={price}
              onChange={setDiscountPrice}
            />
          </div>

          <ProductImageGalleryEditor images={images} onChange={setImages} />

          <div className="grid grid-cols-1 gap-4 rounded-xl border border-border bg-background/60 p-4 sm:grid-cols-2">
            <VariantNameField value={optionName} onChange={setOptionName} />
            <VariantValueInput
              values={optionValues}
              onChange={setOptionValues}
            />
          </div>

          <ul>
            <VariantRow
              option={option}
              productPrice="248"
              countsStock
              onChange={(changes) => setOption({ ...option, ...changes })}
            />
          </ul>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <ProductAvailabilityControl
              value={availControl}
              onChange={setAvailControl}
            />
            <ProductPublishingControl
              value={pubControl}
              onChange={setPubControl}
            />
          </div>

          <ProductFormActions
            cancelHref={`${business.dashboardPath}/products`}
            onSaveDraft={() => setPubControl("draft")}
            onPublish={() => setPubControl("published")}
          />
        </div>

        <div className="flex flex-col gap-4 lg:col-span-4">
          <ProductPreview
            values={{
              ...productToFormValues(categoryKinds, firstProduct),
              name,
              slug,
              description,
              category: selectedCategory,
              price,
              discountPrice,
              images,
              availability: availControl,
              status: pubControl,
            }}
          />

          <Button variant="destructive" onClick={() => setDeleteOpen(true)}>
            Preview 8.31 DeleteProductDialog
          </Button>
        </div>
      </div>

      {/* 8.32 & 8.33 Inline Assembly Toggle */}
      <div className="mt-8 rounded-xl border border-border bg-surface p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-heading text-base font-bold text-foreground">
              8.32, 8.33 and 18.2 ProductForm
            </h3>
            <p className="text-xs text-muted-foreground">
              One form for adding and editing. Nothing is saved from here.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              variant={activeAssembly === "add" ? "primary" : "outline"}
              onClick={() =>
                setActiveAssembly(activeAssembly === "add" ? "none" : "add")
              }
            >
              8.32 Add Form
            </Button>
            <Button
              variant={activeAssembly === "edit" ? "primary" : "outline"}
              onClick={() =>
                setActiveAssembly(activeAssembly === "edit" ? "none" : "edit")
              }
            >
              8.33 Edit Form
            </Button>
          </div>
        </div>

        {activeAssembly === "add" && (
          <div className="mt-6 rounded-xl bg-background p-4 sm:p-6">
            <ProductForm otherProducts={() => sampleVendorProducts} onSave={() => {}} />
          </div>
        )}

        {activeAssembly === "edit" && (
          <div className="mt-6 rounded-xl bg-background p-4 sm:p-6">
            <ProductForm
              product={firstProduct}
              otherProducts={() => sampleVendorProducts.slice(1)}
              onSave={() => {}}
              onDelete={() => {}}
            />
          </div>
        )}
      </div>

      <DeleteProductDialog
        open={deleteOpen}
        productNames={[name || firstProduct.name]}
        onClose={() => setDeleteOpen(false)}
        onConfirmDelete={() => setDeleteOpen(false)}
      />
    </section>
  );
}
