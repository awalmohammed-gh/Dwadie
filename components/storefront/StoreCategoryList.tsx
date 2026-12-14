import { MarketplaceCategories } from "@/components/marketplace/MarketplaceCategories";

// The store's own category pills (10.12, SV8): "All", then this store's
// categories, scrolling sideways when they don't fit. The approved
// marketplace pills row (4.8) unchanged, given the store's categories
// instead of the marketplace's.
//
// No "use client" of its own: the pills row inside is a Client Component,
// and the page that places this passes the function to run on a choice.
// Place it directly inside PageContainer: the row runs edge to edge (MC2).

type StoreCategoryListProps = {
  /** The store's category names, in order. "All" is added in front. */
  categories: string[];
  /** Runs with the chosen category's name ("All" means every product). */
  onCategoryChange: (category: string) => void;
  /** For layout only (outer spacing). */
  className?: string;
};

export function StoreCategoryList({
  categories,
  onCategoryChange,
  className,
}: StoreCategoryListProps) {
  return (
    <MarketplaceCategories
      categories={categories}
      onCategoryChange={onCategoryChange}
      className={className}
    />
  );
}
