"use client";

import { useState } from "react";
import { AddCategoryDialog } from "@/components/categories/AddCategoryDialog";
import { CategoryPageHeader } from "@/components/categories/CategoryPageHeader";
import { CategoryTable } from "@/components/categories/CategoryTable";
import { DeleteCategoryDialog } from "@/components/categories/DeleteCategoryDialog";
import { EditCategoryDialog } from "@/components/categories/EditCategoryDialog";
import { useVendorCategories } from "@/components/categories/useVendorCategories";
import type { VendorCategory } from "@/lib/types";

// The Categories page: the shop's categories and the dialogs that add, edit
// and delete them. The categories themselves are shared with the products'
// pages (useVendorCategories).
//
// Client Component: it opens and closes the dialogs.

export function CategoriesManagementView() {
  const { categories, addCategory, saveCategory, deleteCategory } = useVendorCategories();
  const [addOpen, setAddOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<VendorCategory | null>(null);
  const [deletingCategory, setDeletingCategory] = useState<VendorCategory | null>(null);

  function handleConfirmDelete() {
    if (deletingCategory !== null) {
      deleteCategory(deletingCategory.id);
    }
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
        onEditCategory={setEditingCategory}
        onDeleteCategory={setDeletingCategory}
        onAddCategory={() => setAddOpen(true)}
      />

      <AddCategoryDialog
        open={addOpen}
        existingCategories={categories}
        onClose={() => setAddOpen(false)}
        onCreateCategory={addCategory}
      />

      <EditCategoryDialog
        open={editingCategory !== null}
        category={editingCategory}
        existingCategories={categories}
        onClose={() => setEditingCategory(null)}
        onSaveCategory={saveCategory}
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
