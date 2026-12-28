"use client";

// The form for adding and for editing a product (8.32, 8.33; one form since
// 18.2). It holds what the vendor typed; the rules are in lib/product-form.ts.
//
// The buttons at the bottom decide the status, so the form can't say one thing
// and do another. When something is wrong, the page goes to the first field
// that needs fixing.

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { Archive, ArrowLeft, CheckCircle2, Trash2 } from "lucide-react";
import { useVendorCategories } from "@/components/categories/useVendorCategories";
import { useDashboardHref } from "@/components/dashboard/VendorDashboardProvider";
import { DeleteProductDialog } from "@/components/products/DeleteProductDialog";
import { DiscountPriceField } from "@/components/products/DiscountPriceField";
import { ProductCategorySelector } from "@/components/products/ProductCategorySelector";
import { ProductDescriptionField } from "@/components/products/ProductDescriptionField";
import { ProductDetailsFields } from "@/components/products/ProductDetailsFields";
import { ProductFormActions } from "@/components/products/ProductFormActions";
import { ProductImageGalleryEditor } from "@/components/products/ProductImageGalleryEditor";
import { ProductNameField } from "@/components/products/ProductNameField";
import { ProductOptionsEditor } from "@/components/products/ProductOptionsEditor";
import { ProductPlaceField } from "@/components/products/ProductPlaceField";
import { ProductPreview } from "@/components/products/ProductPreview";
import { ProductPriceField } from "@/components/products/ProductPriceField";
import { ProductSlugField } from "@/components/products/ProductSlugField";
import { ProductStockFields } from "@/components/products/ProductStockFields";
import { ButtonLink } from "@/components/ui/ButtonLink";
import {
  chooseCategory,
  createEmptyProductFormValues,
  productToFormValues,
  validateProductForm,
} from "@/lib/product-form";
import { slugifyProduct } from "@/lib/products";
import type {
  ProductFormErrors,
  ProductFormValues,
  VendorProduct,
  VendorProductStatus,
} from "@/lib/types";

type ProductFormProps = {
  /** The product to edit. Leave out to add a new one. */
  product?: VendorProduct;
  /** The vendor's other products, whose addresses and codes are taken. Asked
      for when saving, so the answer is always up to date. */
  otherProducts: () => VendorProduct[];
  onSave: (values: ProductFormValues) => void;
  /** With a product to edit: deletes it. */
  onDelete?: () => void;
};

// ── Styles ───────────────────────────────────────────────────

const backLinkStyles =
  "inline-flex items-center gap-1.5 rounded-xs text-sm font-medium text-muted-foreground " +
  "transition-colors hover:text-foreground";

const pageTitleStyles =
  "mt-2 font-heading text-[1.75rem] leading-9 font-bold tracking-[-0.02em] text-foreground";

const deleteButtonStyles =
  "inline-flex h-11 items-center gap-1.5 rounded-control border border-error/30 bg-surface px-3.5 " +
  "text-sm font-semibold text-error-hover transition-colors hover:bg-error-soft";

const archivedNoteStyles =
  "flex items-start gap-2.5 rounded-xl border border-border bg-muted px-4 py-3 text-sm text-foreground";

const savedNoticeStyles =
  "flex flex-wrap items-center justify-between gap-3 rounded-xl border border-success/30 " +
  "bg-success-soft px-4 py-3 text-sm font-medium text-success-strong";

// The form (8 of 12 columns) and the preview (4), which stays in view.
const columnsStyles = "grid grid-cols-1 items-start gap-6 lg:grid-cols-12";
const formColumn = "flex min-w-0 flex-col gap-6 lg:col-span-8";
const previewColumn = "lg:sticky lg:top-23 lg:col-span-4";

const cardStyles =
  "flex flex-col gap-5 rounded-xl border border-border bg-surface p-5 sm:p-6";

export function ProductForm({ product, otherProducts, onSave, onDelete }: ProductFormProps) {
  const { categoryKinds } = useVendorCategories();
  const productsHref = useDashboardHref()("/products");
  const [values, setValues] = useState<ProductFormValues>(() =>
    product === undefined
      ? createEmptyProductFormValues(categoryKinds)
      : productToFormValues(categoryKinds, product),
  );

  // Next.js keeps this page while the vendor is on another one. A category
  // renamed or deleted meanwhile is changed here too.
  const hasCategory = (name: string) =>
    categoryKinds.categories.some((category) => category.name === name);
  if (values.category !== "" && !hasCategory(values.category)) {
    const categoryNow = product?.category ?? "";
    setValues({ ...values, category: hasCategory(categoryNow) ? categoryNow : "" });
  }

  // A new product's address follows its name until the vendor types one.
  const [hasOwnSlug, setHasOwnSlug] = useState(product !== undefined);
  const [errors, setErrors] = useState<ProductFormErrors>({});
  const [savedNotice, setSavedNotice] = useState<string>();
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isDeleted, setIsDeleted] = useState(false);

  // Goes to the first field that needs fixing, each time saving fails.
  const formRef = useRef<HTMLDivElement>(null);
  const [failedSaves, setFailedSaves] = useState(0);
  useEffect(() => {
    if (failedSaves === 0) {
      return;
    }
    const firstWrong = formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]');
    firstWrong?.scrollIntoView({ block: "center" });
    firstWrong?.focus({ preventScroll: true });
  }, [failedSaves]);

  /** Changes some values, and forgets what was wrong with them. */
  function change(changes: Partial<ProductFormValues>) {
    const noErrors = Object.fromEntries(Object.keys(changes).map((name) => [name, undefined]));
    setSavedNotice(undefined);
    setValues((previous) => ({ ...previous, ...changes }));
    setErrors((previous) => ({ ...previous, ...noErrors }));
  }

  function changeName(name: string) {
    change(hasOwnSlug ? { name } : { name, slug: slugifyProduct(name) });
  }

  function changeSlug(slug: string) {
    setHasOwnSlug(true);
    change({ slug: slug.toLowerCase().replace(/[^a-z0-9-]/g, "") });
  }

  function save(status: VendorProductStatus) {
    const nextErrors = validateProductForm(values, otherProducts(), status === "published");
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setSavedNotice(undefined);
      setFailedSaves((count) => count + 1);
      return;
    }

    const nextValues = { ...values, status };
    setValues(nextValues);
    onSave(nextValues);
    setSavedNotice(savedText(nextValues.name.trim(), status));
  }

  if (isDeleted) {
    return (
      <div className="rounded-xl border border-border bg-surface p-8 text-center">
        <p className="font-heading text-lg font-bold text-foreground">
          &ldquo;{product?.name}&rdquo; was deleted
        </p>
        <p className="mt-1 mb-5 text-sm text-muted-foreground">
          It is no longer in your product list.
        </p>
        <ButtonLink href={productsHref}>Return to products</ButtonLink>
      </div>
    );
  }

  const isArchived = values.status === "archived";

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Link href={productsHref} className={backLinkStyles}>
            <ArrowLeft aria-hidden="true" className="size-4" />
            Back to products
          </Link>
          <h1 className={pageTitleStyles}>
            {product === undefined ? "Add product" : "Edit product"}
          </h1>
        </div>

        {onDelete !== undefined && (
          <button
            type="button"
            onClick={() => setIsDeleteOpen(true)}
            className={deleteButtonStyles}
          >
            <Trash2 aria-hidden="true" className="size-4" />
            Delete product
          </button>
        )}
      </div>

      {isArchived && (
        <div className={archivedNoteStyles}>
          <Archive aria-hidden="true" className="mt-0.5 size-4.5 shrink-0 text-muted-foreground" />
          <p>
            <span className="font-semibold">This product is archived.</span> &ldquo;Save
            changes&rdquo; keeps it archived. &ldquo;Save &amp; publish&rdquo; marks it as
            published again.
          </p>
        </div>
      )}

      {savedNotice !== undefined && (
        <div role="status" className={savedNoticeStyles}>
          <span className="flex min-w-0 items-center gap-2 wrap-anywhere">
            <CheckCircle2 aria-hidden="true" className="size-4.5 shrink-0" />
            {savedNotice}
          </span>
          <Link
            href={productsHref}
            className="rounded-xs font-semibold underline underline-offset-4"
          >
            View all products
          </Link>
        </div>
      )}

      <div className={columnsStyles}>
        <div ref={formRef} className={formColumn}>
          <FormCard title="Product">
            <ProductNameField value={values.name} onChange={changeName} error={errors.name} />
            <ProductSlugField
              value={values.slug}
              onChange={changeSlug}
              error={errors.slug}
              freeSlug={errors.slug === undefined ? undefined : errors.freeSlug}
            />
            <ProductCategorySelector
              value={values.category}
              onChange={(category) => change(chooseCategory(categoryKinds, values, category))}
              error={errors.category}
            />
            <ProductDescriptionField
              value={values.description}
              onChange={(description) => change({ description })}
            />
          </FormCard>

          <section className={cardStyles}>
            <ProductImageGalleryEditor
              images={values.images}
              onChange={(images) => change({ images })}
            />
          </section>

          <FormCard title="Price">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <ProductPriceField
                value={values.price}
                onChange={(price) => {
                  change({ price });
                  // It may have been wrong only next to the old price.
                  setErrors((previous) => ({ ...previous, discountPrice: undefined }));
                }}
                error={errors.price}
              />
              <DiscountPriceField
                value={values.discountPrice}
                regularPrice={values.price}
                onChange={(discountPrice) => change({ discountPrice })}
                error={errors.discountPrice}
              />
            </div>
          </FormCard>

          <FormCard
            title="Details"
            description="The facts customers ask about. All of them are optional."
          >
            <ProductDetailsFields values={values} onChange={change} />
          </FormCard>

          <FormCard
            title="Options"
            description="Add what customers choose from, such as a size. Leave this out if there is only one version."
          >
            <ProductOptionsEditor values={values} errors={errors} onChange={change} />
          </FormCard>

          <FormCard title="Stock">
            <ProductStockFields values={values} errors={errors} onChange={change} />
          </FormCard>

          <section className={cardStyles}>
            <ProductPlaceField value={values.soldIn} onChange={(soldIn) => change({ soldIn })} />
          </section>

          <ProductFormActions
            cancelHref={productsHref}
            saveLabel={isArchived ? "Save changes" : "Save draft"}
            publishLabel={product === undefined ? "Publish product" : "Save & publish"}
            onSaveDraft={() => save(isArchived ? "archived" : "draft")}
            onPublish={() => save("published")}
          />
        </div>

        <div className={previewColumn}>
          <ProductPreview values={values} />
        </div>
      </div>

      {onDelete !== undefined && (
        <DeleteProductDialog
          open={isDeleteOpen}
          productNames={[product?.name ?? values.name]}
          onClose={() => setIsDeleteOpen(false)}
          onConfirmDelete={() => {
            setIsDeleteOpen(false);
            setIsDeleted(true);
            onDelete();
          }}
        />
      )}
    </div>
  );
}

/** What the form says after saving. Published products reach the shop and the
    marketplace once the backend exists, so it only speaks of the list. */
function savedText(name: string, status: VendorProductStatus): string {
  switch (status) {
    case "published":
      return `“${name}” is saved and marked as published in your product list.`;
    case "archived":
      return `Changes to “${name}” have been saved. It is still archived.`;
    case "draft":
      return `“${name}” has been saved as a draft.`;
  }
}

type FormCardProps = { title: string; description?: string; children: ReactNode };

function FormCard({ title, description, children }: FormCardProps) {
  return (
    <section className={cardStyles}>
      <div>
        <h2 className="font-heading text-base font-bold text-foreground">{title}</h2>
        {description !== undefined && (
          <p className="mt-0.5 text-[0.8125rem] text-muted-foreground">{description}</p>
        )}
      </div>
      {children}
    </section>
  );
}
