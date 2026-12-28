"use client";

import { useState } from "react";
import { CategoryDescription } from "@/components/categories/CategoryDescription";
import { CategoryMarketplaceField } from "@/components/categories/CategoryMarketplaceField";
import { CategoryNameField } from "@/components/categories/CategoryNameField";
import { CategorySlugField } from "@/components/categories/CategorySlugField";
import { CategoryStatusControl } from "@/components/categories/CategoryStatusControl";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import {
  createEmptyCategoryFormValues,
  slugifyCategory,
  validateCategoryForm,
} from "@/lib/vendor-categories";
import type { CategoryFormErrors, CategoryFormValues, VendorCategory } from "@/lib/types";

// 9.10 AddCategoryDialog: 480px modal combining approved fields.

type AddCategoryDialogProps = {
  open: boolean;
  existingCategories?: VendorCategory[];
  onClose: () => void;
  onCreateCategory: (values: CategoryFormValues) => void;
};

export function AddCategoryDialog({
  open,
  existingCategories = [],
  onClose,
  onCreateCategory,
}: AddCategoryDialogProps) {
  const [values, setValues] = useState<CategoryFormValues>(
    createEmptyCategoryFormValues,
  );
  const [slugTouched, setSlugTouched] = useState(false);
  const [errors, setErrors] = useState<CategoryFormErrors>({});

  function resetForm() {
    setValues(createEmptyCategoryFormValues());
    setSlugTouched(false);
    setErrors({});
  }

  function handleNameChange(name: string) {
    setValues((prev) => ({
      ...prev,
      name,
      slug: slugTouched ? prev.slug : slugifyCategory(name),
    }));
  }

  function handleSlugChange(slug: string) {
    setSlugTouched(true);
    setValues((prev) => ({ ...prev, slug }));
  }

  function handleCancel() {
    resetForm();
    onClose();
  }

  function handleSubmit() {
    const validationErrors = validateCategoryForm(values, existingCategories);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    onCreateCategory({
      ...values,
      name: values.name.trim(),
      slug: values.slug.trim(),
      description: values.description.trim(),
    });
    resetForm();
    onClose();
  }

  return (
    <Modal
      open={open}
      // handleCancel, not onClose: the ✕ button and Esc must clear the form
      // too, the same as Cancel, so it opens empty next time.
      onClose={handleCancel}
      maxWidth="480"
      closeOnOverlayClick={false}
      title="Add category"
      description="Create a category to organize products on your storefront."
      footer={
        <>
          <Button variant="outline" onClick={handleCancel}>
            Cancel
          </Button>
          {/* Main action placed LAST per Modal rule MO4 */}
          <Button variant="primary" onClick={handleSubmit}>
            Create category
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-5 py-1">
        <CategoryNameField
          value={values.name}
          onChange={handleNameChange}
          error={errors.name}
        />

        <CategorySlugField
          value={values.slug}
          onChange={handleSlugChange}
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
