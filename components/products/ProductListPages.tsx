import { ChevronLeft, ChevronRight } from "lucide-react";

// Under a long product list: which products are showing, and the pages
// before and after (18.1). A list that fits on one page has none.

type ProductListPagesProps = {
  /** The first and last product showing, counting from 1. */
  first: number;
  last: number;
  total: number;
  onPrevious: () => void;
  onNext: () => void;
};

const buttonStyles =
  "inline-flex h-11 items-center gap-1.5 rounded-control border border-input bg-surface px-3.5 " +
  "text-sm font-semibold text-foreground transition-colors duration-150 " +
  "enabled:hover:bg-muted disabled:opacity-45";

export function ProductListPages({
  first,
  last,
  total,
  onPrevious,
  onNext,
}: ProductListPagesProps) {
  return (
    <nav
      aria-label="Product pages"
      className="flex flex-wrap items-center justify-between gap-3 border-t border-border p-3 sm:px-4"
    >
      <p role="status" className="text-sm text-muted-foreground tabular-nums">
        {first} to {last} of {total} products
      </p>
      <div className="flex gap-2">
        <button type="button" onClick={onPrevious} disabled={first === 1} className={buttonStyles}>
          <ChevronLeft aria-hidden="true" className="size-4" />
          Previous
        </button>
        <button type="button" onClick={onNext} disabled={last === total} className={buttonStyles}>
          Next
          <ChevronRight aria-hidden="true" className="size-4" />
        </button>
      </div>
    </nav>
  );
}
