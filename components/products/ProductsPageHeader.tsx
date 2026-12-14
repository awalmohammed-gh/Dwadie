import Link from "next/link";
import { Plus } from "lucide-react";

// 8.1 ProductsPageHeader: 28px title, muted product count and 44px Add product button.

type ProductsPageHeaderProps = {
  title?: string;
  totalCount: number;
  filteredCount?: number;
  addHref?: string;
  onAddClick?: () => void;
};

export function ProductsPageHeader({
  title = "Products",
  totalCount,
  filteredCount,
  addHref = "/dashboard/products/new",
  onAddClick,
}: ProductsPageHeaderProps) {
  const isFiltered =
    filteredCount !== undefined && filteredCount !== totalCount;
  const countText = isFiltered
    ? `${filteredCount} of ${totalCount} ${totalCount === 1 ? "product" : "products"}`
    : `${totalCount} ${totalCount === 1 ? "product" : "products"}`;

  const addButtonClasses =
    "inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-control " +
    "bg-primary px-4 text-sm font-semibold text-surface transition-colors duration-150 " +
    "hover:bg-primary-hover active:bg-primary-hover";

  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 className="font-heading text-[1.75rem] leading-9 font-bold tracking-[-0.02em] text-foreground">
          {title}
        </h1>
        <p className="mt-0.5 text-sm text-muted-foreground tabular-nums">
          {countText}
        </p>
      </div>

      {onAddClick ? (
        <button type="button" onClick={onAddClick} className={addButtonClasses}>
          <Plus aria-hidden="true" className="size-4.5" />
          Add product
        </button>
      ) : (
        <Link href={addHref} className={addButtonClasses}>
          <Plus aria-hidden="true" className="size-4.5" />
          Add product
        </Link>
      )}
    </div>
  );
}
