"use client";

import { useState } from "react";
import { AddCategoryDialog } from "@/components/categories/AddCategoryDialog";
import { CategoryPageHeader } from "@/components/categories/CategoryPageHeader";
import { CategoryTable } from "@/components/categories/CategoryTable";
import { DeleteCategoryDialog } from "@/components/categories/DeleteCategoryDialog";
import { EditCategoryDialog } from "@/components/categories/EditCategoryDialog";
import { sampleVendorCategories } from "@/lib/vendor-categories";
import type { CategoryFormValues, VendorCategory } from "@/lib/types";

type CategoriesManagementViewProps = {
  initialCategories?: VendorCategory[];
};

export function CategoriesManagementView({
  initialCategories = sampleVendorCategories,
}: CategoriesManagementViewProps) {
  const [categories, setCategories] =
    useState<VendorCategory[]>(initialCategories);
  const [addOpen, setAddOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<VendorCategory | null>(
    null,
  );
  const [deletingCategory, setDeletingCategory] =
    useState<VendorCategory | null>(null);

  const existingSlugs = categories.map((cat) => cat.slug);

  function handleCreateCategory(values: CategoryFormValues) {
    const newCategory: VendorCategory = {
      id: `cat-${Date.now()}`,
      name: values.name,
      slug: values.slug,
      description: values.description,
      status: values.status,
      productCount: 0,
    };
    setCategories((prev) => [newCategory, ...prev]);
  }

  function handleSaveCategory(categoryId: string, values: CategoryFormValues) {
    setCategories((prev) =>
      prev.map((cat) =>
        cat.id === categoryId
          ? {
              ...cat,
              name: values.name,
              slug: values.slug,
              description: values.description,
              status: values.status,
            }
          : cat,
      ),
    );
  }

  function handleConfirmDelete() {
    if (!deletingCategory) return;
    setCategories((prev) =>
      prev.filter((cat) => cat.id !== deletingCategory.id),
    );
    setDeletingCategory(null);
  }

  return (
    <div className="flex flex-col gap-5">
      <CategoryPageHeader
        count={categories.length}
        onAddCategory={() => setAddOpen(true)}
      />

      <CategoryTable
        categories={categories}
        onEditCategory={(cat) => setEditingCategory(cat)}
        onDeleteCategory={(cat) => setDeletingCategory(cat)}
        onAddCategory={() => setAddOpen(true)}
      />

      <AddCategoryDialog
        open={addOpen}
        existingSlugs={existingSlugs}
        onClose={() => setAddOpen(false)}
        onCreateCategory={handleCreateCategory}
      />

      <EditCategoryDialog
        open={editingCategory !== null}
        category={editingCategory}
        existingSlugs={existingSlugs}
        onClose={() => setEditingCategory(null)}
        onSaveCategory={handleSaveCategory}
      />

      <DeleteCategoryDialog
        open={deletingCategory !== null}
        categoryName={deletingCategory?.name ?? "this category"}
        productCount={deletingCategory?.productCount ?? 0}
        onClose={() => setDeletingCategory(null)}
        onConfirmDelete={handleConfirmDelete}
      />
    </div>
  );
}
