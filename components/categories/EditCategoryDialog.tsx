"use client";

import { useState } from "react";
import { CategoryDescription } from "@/components/categories/CategoryDescription";
import { CategoryMarketplaceField } from "@/components/categories/CategoryMarketplaceField";
import { CategoryNameField } from "@/components/categories/CategoryNameField";
import { CategorySlugField } from "@/components/categories/CategorySlugField";
import { CategoryStatusControl } from "@/components/categories/CategoryStatusControl";
import { CategoryThumbnail } from "@/components/categories/CategoryThumbnail";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import {
  categoryToFormValues,
  createEmptyCategoryFormValues,
  validateCategoryForm,
} from "@/lib/vendor-categories";
import type {
  CategoryFormErrors,
  CategoryFormValues,
  VendorCategory,
} from "@/lib/types";

// 9.11 EditCategoryDialog: Existing category values in approved form components.

type EditCategoryDialogProps = {
  open: boolean;
  category: VendorCategory | null;
  existingSlugs?: string[];
  onClose: () => void;
  onSaveCategory: (categoryId: string, values: CategoryFormValues) => void;
};

export function EditCategoryDialog({
  open,
  category,
  existingSlugs = [],
  onClose,
  onSaveCategory,
}: EditCategoryDialogProps) {
  const [trackedId, setTrackedId] = useState<string | null>(
    category?.id ?? null,
  );
  const [values, setValues] = useState<CategoryFormValues>(() =>
    category ? categoryToFormValues(category) : createEmptyCategoryFormValues(),
  );
  const [errors, setErrors] = useState<CategoryFormErrors>({});

  // Sync form fields synchronously during render whenever a different category is selected.
  if ((category?.id ?? null) !== trackedId) {
    setTrackedId(category?.id ?? null);
    setValues(
      category
        ? categoryToFormValues(category)
        : createEmptyCategoryFormValues(),
    );
    setErrors({});
  }

  function handleSave() {
    if (!category) return;

    const validationErrors = validateCategoryForm(
      values,
      existingSlugs,
      category.slug,
    );
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    onSaveCategory(category.id, {
      ...values,
      name: values.name.trim(),
      slug: values.slug.trim(),
      description: values.description.trim(),
    });
    onClose();
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      maxWidth="480"
      closeOnOverlayClick={false}
      title="Edit category"
      description="Update this category's name, URL slug, description, or visibility."
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSave}>
            Save changes
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-5 py-1">
        {category && (
          <div className="flex items-center gap-3 rounded-xl border border-border bg-muted/45 p-3">
            <CategoryThumbnail src={category.imageSrc} alt="" />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-foreground">
                {category.name}
              </p>
              <p className="text-xs text-muted-foreground tabular-nums">
                {category.productCount}{" "}
                {category.productCount === 1 ? "product" : "products"} assigned
              </p>
            </div>
          </div>
        )}

        <CategoryNameField
          value={values.name}
          onChange={(name) => setValues((prev) => ({ ...prev, name }))}
          error={errors.name}
        />

        <CategorySlugField
          value={values.slug}
          onChange={(slug) => setValues((prev) => ({ ...prev, slug }))}
          error={errors.slug}
        />

        <CategoryDescription
          value={values.description}
          onChange={(description) =>
            setValues((prev) => ({ ...prev, description }))
          }
        />

        <CategoryMarketplaceField
          value={values.marketplaceCategory}
          onChange={(marketplaceCategory) =>
            setValues((prev) => ({ ...prev, marketplaceCategory }))
          }
        />

        <CategoryStatusControl
          value={values.status}
          onChange={(status) => setValues((prev) => ({ ...prev, status }))}
        />
      </div>
    </Modal>
  );
}
