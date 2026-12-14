import { PageContainer } from "@/components/layout/PageContainer";
import { marketplaceCategories } from "@/lib/marketplace";
import type { HomeCategoryId } from "@/lib/types";

type MarketplaceCategoryBarProps = {
  selectedCategory: HomeCategoryId;
  onSelectCategory: (category: HomeCategoryId) => void;
};

export function MarketplaceCategoryBar({
  selectedCategory,
  onSelectCategory,
}: MarketplaceCategoryBarProps) {
  return (
    <div id="categories" className="bg-surface pt-3.5 pb-2">
      <PageContainer>
        <div
          role="tablist"
          aria-label="Product and business categories"
          className="flex items-center gap-2.5 overflow-x-auto pb-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {marketplaceCategories.map((category) => {
            const active = category === selectedCategory;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectCategory(category)}
                className={
                  active
                    ? "inline-flex h-8.5 shrink-0 items-center justify-center rounded-full border border-primary bg-primary px-4 text-xs font-semibold text-surface transition-colors"
                    : "inline-flex h-8.5 shrink-0 items-center justify-center rounded-full border border-border bg-surface px-4 text-xs font-medium text-foreground transition-colors hover:border-primary/40 hover:bg-muted/60"
                }
              >
                {category}
              </button>
            );
          })}
        </div>
      </PageContainer>
    </div>
  );
}
