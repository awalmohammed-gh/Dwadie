"use client";

import { useState } from "react";
import Link from "next/link";
import { Archive, ArrowLeft, CheckCircle2, Plus, Trash2 } from "lucide-react";
import { DeleteProductDialog } from "@/components/products/DeleteProductDialog";
import { DiscountPriceField } from "@/components/products/DiscountPriceField";
import { ProductAvailabilityControl } from "@/components/products/ProductAvailabilityControl";
import { ProductCategorySelector } from "@/components/products/ProductCategorySelector";
import { ProductDescriptionField } from "@/components/products/ProductDescriptionField";
import { ProductFormActions } from "@/components/products/ProductFormActions";
import { ProductImageGalleryEditor } from "@/components/products/ProductImageGalleryEditor";
import { ProductNameField } from "@/components/products/ProductNameField";
import { ProductPreview } from "@/components/products/ProductPreview";
import { ProductPriceField } from "@/components/products/ProductPriceField";
import { ProductSlugField } from "@/components/products/ProductSlugField";
import { VariantNameField } from "@/components/products/VariantNameField";
import { VariantRow } from "@/components/products/VariantRow";
import { VariantValueInput } from "@/components/products/VariantValueInput";
import {
  productToFormValues,
  syncVariantsWithOptionGroups,
  validateProductForm,
} from "@/lib/products";
import type {
  ProductFormErrors,
  ProductFormValues,
  VendorProduct,
  VendorProductOptionGroup,
  VendorProductStatus,
} from "@/lib/types";

// 8.33 EditProductFormAssembly: Reuse approved fields populated with existing mock product data.

type EditProductFormAssemblyProps = {
  product: VendorProduct;
  backHref?: string;
  onUpdated?: (values: ProductFormValues) => void;
  onDeleted?: (productId: string) => void;
};

export function EditProductFormAssembly({
  product,
  backHref = "/dashboard/products",
  onUpdated,
  onDeleted,
}: EditProductFormAssemblyProps) {
  const [values, setValues] = useState<ProductFormValues>(() =>
    productToFormValues(product),
  );
  const [errors, setErrors] = useState<ProductFormErrors>({});
  const [savedNotice, setSavedNotice] = useState<string>();
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [isDeleted, setIsDeleted] = useState(false);

  function updateField<K extends keyof ProductFormValues>(
    key: K,
    nextValue: ProductFormValues[K],
  ) {
    setSavedNotice(undefined);
    setValues((prev) => ({ ...prev, [key]: nextValue }));
  }

  function handleSlugChange(rawSlug: string) {
    updateField("slug", rawSlug.toLowerCase().replace(/[^a-z0-9-]/g, ""));
  }

  function handlePriceChange(price: string) {
    setSavedNotice(undefined);
    const numeric = Number(price);
    setValues((prev) => ({
      ...prev,
      price,
      variants: syncVariantsWithOptionGroups(
        prev.optionGroups,
        numeric,
        prev.variants,
      ),
    }));
  }

  function handleOptionGroupsChange(nextGroups: VendorProductOptionGroup[]) {
    setSavedNotice(undefined);
    const basePrice = Number(values.price);
    setValues((prev) => ({
      ...prev,
      optionGroups: nextGroups,
      variants: syncVariantsWithOptionGroups(
        nextGroups,
        basePrice,
        prev.variants,
      ),
    }));
  }

  function addOptionGroup() {
    if (values.optionGroups.length >= 2) return;
    const defaultName = values.optionGroups.length === 0 ? "Size" : "Color";
    handleOptionGroupsChange([
      ...values.optionGroups,
      {
        id: `opt-${Date.now()}`,
        name: defaultName,
        values: [],
      },
    ]);
  }

  function removeOptionGroup(groupId: string) {
    handleOptionGroupsChange(
      values.optionGroups.filter((group) => group.id !== groupId),
    );
  }

  function submitWithStatus(targetStatus: VendorProductStatus) {
    const nextValues: ProductFormValues = { ...values, status: targetStatus };
    const validationErrors = validateProductForm(
      nextValues,
      targetStatus === "published",
    );
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSavedNotice(undefined);
      return;
    }

    setValues(nextValues);
    onUpdated?.(nextValues);

    const savedName = nextValues.name.trim();
    let notice = `“${savedName}” has been saved as a draft.`;
    if (targetStatus === "published") {
      notice = `Changes to “${savedName}” have been published.`;
    }
    if (targetStatus === "archived") {
      notice = `Changes to “${savedName}” have been saved. It is still archived.`;
    }
    setSavedNotice(notice);
  }

  // An archived product stays archived when saved: the first button says
  // "Save changes" and keeps it archived, and only "Save & publish" brings
  // it back. Anything else gets the usual "Save draft".
  const isArchived = values.status === "archived";
  let saveLabel = "Save draft";
  let saveStatus: VendorProductStatus = "draft";
  if (isArchived) {
    saveLabel = "Save changes";
    saveStatus = "archived";
  }

  if (isDeleted) {
    return (
      <div className="rounded-xl border border-border bg-surface p-8 text-center">
        <p className="font-heading text-lg font-bold text-foreground">
          &ldquo;{product.name}&rdquo; was deleted
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          The product is no longer listed on your storefront.
        </p>
        <Link
          href={backHref}
          className="mt-5 inline-flex h-11 items-center justify-center rounded-control bg-primary px-5 text-sm font-semibold text-surface transition-colors hover:bg-primary-hover"
        >
          Return to products
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Top back link + heading + Delete trigger */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Link
            href={backHref}
            className="inline-flex items-center gap-1.5 rounded-xs text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            Back to products
          </Link>
          <h1 className="mt-2 font-heading text-[1.75rem] leading-9 font-bold tracking-[-0.02em] text-foreground">
            Edit product
          </h1>
        </div>

        <button
          type="button"
          onClick={() => setDeleteDialogOpen(true)}
          className="inline-flex h-10 items-center gap-1.5 rounded-control border border-error/30 bg-surface px-3.5 text-sm font-semibold text-error-hover transition-colors hover:bg-error-soft"
        >
          <Trash2 aria-hidden="true" className="size-4" />
          Delete product
        </button>
      </div>

      {/* Archived products: say so, and what the buttons will do. */}
      {isArchived && (
        <div className="flex items-start gap-2.5 rounded-xl border border-border bg-muted px-4 py-3 text-sm text-foreground">
          <Archive aria-hidden="true" className="mt-0.5 size-4.5 shrink-0 text-muted-foreground" />
          <p>
            <span className="font-semibold">This product is archived,</span> so
            shoppers can&apos;t see it. &ldquo;Save changes&rdquo; keeps it
            archived. &ldquo;Save &amp; publish&rdquo; shows it in your store
            again.
          </p>
        </div>
      )}

      {savedNotice && (
        <div
          role="status"
          className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-success/30 bg-success-soft px-4 py-3 text-sm font-medium text-success-strong"
        >
          <span className="flex items-center gap-2">
            <CheckCircle2 aria-hidden="true" className="size-4.5 shrink-0" />
            {savedNotice}
          </span>
          <Link
            href={backHref}
            className="rounded-xs font-semibold underline underline-offset-4"
          >
            Back to product list
          </Link>
        </div>
      )}

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* Left Main Form Column (8 cols) */}
        <div className="flex flex-col gap-6 lg:col-span-8">
          <section className="flex flex-col gap-5 rounded-xl border border-border bg-surface p-5 sm:p-6">
            <h2 className="font-heading text-base font-bold text-foreground">
              Product details
            </h2>

            <ProductNameField
              value={values.name}
              onChange={(name) => updateField("name", name)}
              error={errors.name}
            />

            <ProductSlugField
              value={values.slug}
              onChange={handleSlugChange}
              error={errors.slug}
            />

            <ProductCategorySelector
              value={values.category}
              onChange={(category) => updateField("category", category)}
              error={errors.category}
            />

            <ProductDescriptionField
              value={values.description}
              onChange={(description) =>
                updateField("description", description)
              }
              error={errors.description}
            />
          </section>

          <section className="rounded-xl border border-border bg-surface p-5 sm:p-6">
            <ProductImageGalleryEditor
              images={values.images}
              onChange={(images) => updateField("images", images)}
            />
          </section>

          <section className="flex flex-col gap-5 rounded-xl border border-border bg-surface p-5 sm:p-6">
            <h2 className="font-heading text-base font-bold text-foreground">
              Pricing
            </h2>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <ProductPriceField
                value={values.price}
                onChange={handlePriceChange}
                error={errors.price}
              />
              <DiscountPriceField
                value={values.discountPrice}
                regularPrice={values.price}
                onChange={(discountPrice) =>
                  updateField("discountPrice", discountPrice)
                }
                error={errors.discountPrice}
              />
            </div>
          </section>

          <section className="flex flex-col gap-4 rounded-xl border border-border bg-surface p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-heading text-base font-bold text-foreground">
                  Variants (optional)
                </h2>
                <p className="mt-0.5 text-[0.8125rem] text-muted-foreground">
                  Manage options like Size or Color and set variant-specific
                  pricing.
                </p>
              </div>

              {values.optionGroups.length < 2 && (
                <button
                  type="button"
                  onClick={addOptionGroup}
                  className="inline-flex h-9.5 items-center gap-1.5 rounded-control border border-border bg-surface px-3.5 text-xs font-semibold text-foreground transition-colors hover:bg-muted"
                >
                  <Plus aria-hidden="true" className="size-3.5" />
                  Add option
                </button>
              )}
            </div>

            {values.optionGroups.map((group) => (
              <div
                key={group.id}
                className="flex flex-col gap-3.5 rounded-xl border border-border bg-background/60 p-4"
              >
                <div className="flex items-end justify-between gap-3">
                  <VariantNameField
                    value={group.name}
                    onChange={(name) =>
                      handleOptionGroupsChange(
                        values.optionGroups.map((item) =>
                          item.id === group.id ? { ...item, name } : item,
                        ),
                      )
                    }
                    className="flex-1"
                  />
                  <button
                    type="button"
                    aria-label={`Remove ${group.name || "option"}`}
                    onClick={() => removeOptionGroup(group.id)}
                    className="inline-flex h-11 items-center gap-1.5 rounded-control px-3 text-xs font-semibold text-error-hover transition-colors hover:bg-error-soft"
                  >
                    <Trash2 aria-hidden="true" className="size-4" />
                    Remove
                  </button>
                </div>

                <VariantValueInput
                  values={group.values}
                  onChange={(optionValues) =>
                    handleOptionGroupsChange(
                      values.optionGroups.map((item) =>
                        item.id === group.id
                          ? { ...item, values: optionValues }
                          : item,
                      ),
                    )
                  }
                />
              </div>
            ))}

            {values.variants.length > 0 && (
              <div className="mt-2 flex flex-col gap-2.5">
                <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                  Variant pricing &amp; availability ({values.variants.length})
                </p>
                {values.variants.map((variant) => (
                  <VariantRow
                    key={variant.id}
                    variant={variant}
                    onPriceChange={(price) =>
                      updateField(
                        "variants",
                        values.variants.map((item) =>
                          item.id === variant.id ? { ...item, price } : item,
                        ),
                      )
                    }
                    onAvailabilityChange={(available) =>
                      updateField(
                        "variants",
                        values.variants.map((item) =>
                          item.id === variant.id
                            ? { ...item, available }
                            : item,
                        ),
                      )
                    }
                  />
                ))}
              </div>
            )}
          </section>

          {/* Availability (8.24). There is no status control here: the
              buttons below decide it, so the form can't say one thing and
              do another. */}
          <section className="rounded-xl border border-border bg-surface p-5 sm:p-6">
            <ProductAvailabilityControl
              value={values.availability}
              onChange={(availability) =>
                updateField("availability", availability)
              }
            />
          </section>

          {/* Form Actions (8.29): these set the status when saving.
              The first button is "Save draft", or "Save changes" for an
              archived product (see saveLabel above). */}
          <ProductFormActions
            cancelHref={backHref}
            saveLabel={saveLabel}
            publishLabel="Save & publish"
            onSaveDraft={() => submitWithStatus(saveStatus)}
            onPublish={() => submitWithStatus("published")}
          />
        </div>

        {/* Right Sticky Preview Column (4 cols) */}
        <div className="lg:sticky lg:top-23 lg:col-span-4">
          <ProductPreview values={values} />
        </div>
      </div>

      <DeleteProductDialog
        open={deleteDialogOpen}
        productNames={[values.name || product.name]}
        onClose={() => setDeleteDialogOpen(false)}
        onConfirmDelete={() => {
          onDeleted?.(product.id);
          setIsDeleted(true);
        }}
      />
    </div>
  );
}
