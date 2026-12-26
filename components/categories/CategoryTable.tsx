import { FolderPlus } from "lucide-react";
import { CategoryTableRow } from "@/components/categories/CategoryTableRow";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import type { VendorCategory } from "@/lib/types";

// 9.8 CategoryTable: White bordered table with horizontal overflow handling.

type CategoryTableProps = {
  categories: VendorCategory[];
  onEditCategory: (category: VendorCategory) => void;
  onDeleteCategory: (category: VendorCategory) => void;
  onAddCategory?: () => void;
};

const headerCellStyles =
  "h-12 px-4 text-xs font-semibold tracking-wide text-muted-foreground";

export function CategoryTable({
  categories,
  onEditCategory,
  onDeleteCategory,
  onAddCategory,
}: CategoryTableProps) {
  if (categories.length === 0) {
    return (
      <div className="rounded-xl border border-border bg-surface p-6">
        <EmptyState
          icon={<FolderPlus />}
          title="No categories yet"
          description="Group your products into categories like Dresses, Footwear, or Skincare so customers can browse easily."
          action={
            onAddCategory ? (
              <Button variant="primary" onClick={onAddCategory}>
                Create your first category
              </Button>
            ) : undefined
          }
        />
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-surface">
      {/* relative: keeps the hidden "Actions" heading inside this scrolling
          box. Without it, it widened the whole page on phones. */}
      <div className="relative overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse">
          <thead className="border-b border-border bg-muted/75">
            <tr>
              <th scope="col" className={`${headerCellStyles} text-left`}>
                Category
              </th>
              <th scope="col" className={`${headerCellStyles} text-left`}>
                Products
              </th>
              <th scope="col" className={`${headerCellStyles} text-left`}>
                Status
              </th>
              <th scope="col" className={`${headerCellStyles} text-right`}>
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {categories.map((category) => (
              <CategoryTableRow
                key={category.id}
                category={category}
                onEdit={onEditCategory}
                onDelete={onDeleteCategory}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
