import { CategoryActions } from "@/components/categories/CategoryActions";
import { CategoryThumbnail } from "@/components/categories/CategoryThumbnail";
import { Badge } from "@/components/ui/Badge";
import { categoryStatusLabels } from "@/lib/vendor-categories";
import type { VendorCategory } from "@/lib/types";

// 9.7 CategoryTableRow: Name, product count, status and actions in 64px rows.

type CategoryTableRowProps = {
  category: VendorCategory;
  onEdit: (category: VendorCategory) => void;
  onDelete: (category: VendorCategory) => void;
};

export function CategoryTableRow({
  category,
  onEdit,
  onDelete,
}: CategoryTableRowProps) {
  const isActive = category.status === "active";
  const countText = `${category.productCount} ${
    category.productCount === 1 ? "product" : "products"
  }`;

  return (
    <tr className="h-16 border-b border-border transition-colors last:border-b-0 hover:bg-muted/30">
      <td className="px-4 py-2 align-middle text-sm text-foreground">
        <div className="flex items-center gap-3.5">
          <CategoryThumbnail src={category.imageSrc} alt="" />
          <div className="min-w-0">
            <button
              type="button"
              onClick={() => onEdit(category)}
              className="block max-w-full truncate rounded-xs text-left font-semibold text-foreground transition-colors hover:text-primary hover:underline"
            >
              {category.name}
            </button>
            <p className="truncate text-xs text-muted-foreground">
              {category.description || `/${category.slug}`}
            </p>
          </div>
        </div>
      </td>

      <td className="px-4 py-2 align-middle text-sm text-muted-foreground whitespace-nowrap tabular-nums">
        {countText}
      </td>

      <td className="px-4 py-2 align-middle text-sm whitespace-nowrap">
        <Badge variant={isActive ? "success" : "neutral"}>
          {categoryStatusLabels[category.status]}
        </Badge>
      </td>

      <td className="px-4 py-2 text-right align-middle">
        <CategoryActions
          categoryName={category.name}
          onEdit={() => onEdit(category)}
          onDelete={() => onDelete(category)}
        />
      </td>
    </tr>
  );
}
