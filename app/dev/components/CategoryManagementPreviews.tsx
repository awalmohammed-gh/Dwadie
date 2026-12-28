"use client";

import { useState } from "react";
import { useVendorDashboard } from "@/components/dashboard/VendorDashboardProvider";
import { AddCategoryDialog } from "@/components/categories/AddCategoryDialog";
import { CategoryActions } from "@/components/categories/CategoryActions";
import { CategoryDescription } from "@/components/categories/CategoryDescription";
import { CategoryNameField } from "@/components/categories/CategoryNameField";
import { CategoryPageHeader } from "@/components/categories/CategoryPageHeader";
import { CategorySlugField } from "@/components/categories/CategorySlugField";
import { CategoryStatusControl } from "@/components/categories/CategoryStatusControl";
import { CategoryTable } from "@/components/categories/CategoryTable";
import { CategoryThumbnail } from "@/components/categories/CategoryThumbnail";
import { DeleteCategoryDialog } from "@/components/categories/DeleteCategoryDialog";
import { EditCategoryDialog } from "@/components/categories/EditCategoryDialog";
import { Button } from "@/components/ui/Button";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { categoryChangesFrom, sampleVendorCategories } from "@/lib/vendor-categories";
import type {
  CategoryFormValues,
  VendorCategory,
  VendorCategoryStatus,
} from "@/lib/types";

export function CategoryManagementPreviews() {
  const { business } = useVendorDashboard();
  const [categories, setCategories] = useState<VendorCategory[]>(
    sampleVendorCategories,
  );
  const firstCategory = categories[0] ?? sampleVendorCategories[0]!;

  // Standalone field state (9.2 - 9.6)
  const [fieldName, setFieldName] = useState("Handwoven Baskets");
  const [fieldSlug, setFieldSlug] = useState("handwoven-baskets");
  const [fieldDesc, setFieldDesc] = useState(
    "Colorful Bolga market baskets and woven home storage.",
  );
  const [fieldStatus, setFieldStatus] =
    useState<VendorCategoryStatus>("active");

  // Modal state (9.10 - 9.12)
  const [addOpen, setAddOpen] = useState(false);
  const [editingCat, setEditingCat] = useState<VendorCategory | null>(null);
  const [deletingCat, setDeletingCat] = useState<VendorCategory | null>(null);

  function handleCreate(values: CategoryFormValues) {
    setCategories((prev) => [
      {
        id: `cat-${Date.now()}`,
        name: values.name,
        slug: values.slug,
        description: values.description,
        status: values.status,
        productCount: 0,
      },
      ...prev,
    ]);
  }

  function handleSave(categoryId: string, values: CategoryFormValues) {
    setCategories((prev) =>
      prev.map((item) =>
        item.id === categoryId
          ? { ...item, ...categoryChangesFrom(values) }
          : item,
      ),
    );
  }

  return (
    <section
      id="phase-9-category-management"
      aria-labelledby="phase-9-heading"
      className="mt-16 border-t border-border pt-12"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-wider text-primary uppercase">
            Phase 9
          </p>
          <h2
            id="phase-9-heading"
            className="mt-1 font-heading text-2xl font-bold text-foreground"
          >
            Category management (9.1 to 9.12)
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Independent category header, fields, status control with badge
            preview, 48px thumbnail, 64px table rows, actions dropdown, and
            480px add/edit/delete modals.
          </p>
        </div>

        <ButtonLink href={`${business.dashboardPath}/categories`} variant="outline">
          Open the Categories page
        </ButtonLink>
      </div>

      {/* 9.1, 9.7, 9.8, 9.9: Page Header + Category Table */}
      <div className="mt-8 flex flex-col gap-5 rounded-xl bg-background p-4 sm:p-6">
        <CategoryPageHeader
          count={categories.length}
          onAddCategory={() => setAddOpen(true)}
        />

        <CategoryTable
          categories={categories}
          onEditCategory={(cat) => setEditingCat(cat)}
          onDeleteCategory={(cat) => setDeletingCat(cat)}
          onAddCategory={() => setAddOpen(true)}
        />
      </div>

      {/* 9.2 - 9.6, 9.9 - 9.12: Independent Field & Dialog Previews */}
      <div className="mt-8 grid grid-cols-1 items-start gap-6 rounded-xl bg-background p-4 sm:p-6 lg:grid-cols-12">
        <div className="flex flex-col gap-5 rounded-xl border border-border bg-surface p-5 lg:col-span-7">
          <p className="text-xs font-semibold text-muted-foreground uppercase">
            9.2 Name · 9.3 Slug · 9.4 Description · 9.5 Status Control
          </p>
          <CategoryNameField value={fieldName} onChange={setFieldName} />
          <CategorySlugField value={fieldSlug} onChange={setFieldSlug} />
          <CategoryDescription value={fieldDesc} onChange={setFieldDesc} />
          <CategoryStatusControl
            value={fieldStatus}
            onChange={setFieldStatus}
          />
        </div>

        <div className="flex flex-col gap-5 lg:col-span-5">
          <div className="rounded-xl border border-border bg-surface p-5">
            <p className="mb-3 text-xs font-semibold text-muted-foreground uppercase">
              9.6 CategoryThumbnail (48px) &amp; 9.9 CategoryActions
            </p>
            <div className="flex items-center gap-4">
              <CategoryThumbnail
                src={firstCategory.imageSrc}
                alt={firstCategory.name}
              />
              <CategoryThumbnail />
              <CategoryActions
                categoryName={firstCategory.name}
                onEdit={() => setEditingCat(firstCategory)}
                onDelete={() => setDeletingCat(firstCategory)}
              />
            </div>
          </div>

          <div className="flex flex-col gap-3 rounded-xl border border-border bg-surface p-5">
            <p className="text-xs font-semibold text-muted-foreground uppercase">
              9.10 Add · 9.11 Edit · 9.12 Delete Dialogs
            </p>
            <Button variant="primary" onClick={() => setAddOpen(true)}>
              Open 9.10 AddCategoryDialog (480px)
            </Button>
            <Button
              variant="outline"
              onClick={() => setEditingCat(firstCategory)}
            >
              Open 9.11 EditCategoryDialog (480px)
            </Button>
            <Button
              variant="destructive"
              onClick={() => setDeletingCat(firstCategory)}
            >
              Open 9.12 DeleteCategoryDialog
            </Button>
          </div>
        </div>
      </div>

      <AddCategoryDialog
        open={addOpen}
        existingSlugs={categories.map((item) => item.slug)}
        onClose={() => setAddOpen(false)}
        onCreateCategory={handleCreate}
      />

      <EditCategoryDialog
        open={editingCat !== null}
        category={editingCat}
        existingSlugs={categories.map((item) => item.slug)}
        onClose={() => setEditingCat(null)}
        onSaveCategory={handleSave}
      />

      <DeleteCategoryDialog
        open={deletingCat !== null}
        categoryName={deletingCat?.name ?? "Category"}
        productCount={deletingCat?.productCount ?? 0}
        onClose={() => setDeletingCat(null)}
        onConfirmDelete={() => {
          if (deletingCat) {
            setCategories((prev) =>
              prev.filter((item) => item.id !== deletingCat.id),
            );
          }
        }}
      />
    </section>
  );
}
