import { Plus } from "lucide-react";

// 9.1 CategoryPageHeader: 28px title, count and green Add category button.

type CategoryPageHeaderProps = {
  title?: string;
  count: number;
  onAddCategory: () => void;
};

export function CategoryPageHeader({
  title = "Categories",
  count,
  onAddCategory,
}: CategoryPageHeaderProps) {
  const countLabel = `${count} ${count === 1 ? "category" : "categories"}`;

  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 className="font-heading text-[1.75rem] leading-9 font-bold tracking-[-0.02em] text-foreground">
          {title}
        </h1>
        <p className="mt-0.5 text-sm text-muted-foreground tabular-nums">
          {countLabel}
        </p>
      </div>

      <button
        type="button"
        onClick={onAddCategory}
        className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-control bg-primary px-4 text-sm font-semibold text-surface transition-colors duration-150 hover:bg-primary-hover active:bg-primary-hover"
      >
        <Plus aria-hidden="true" className="size-4.5" />
        Add category
      </button>
    </div>
  );
}
