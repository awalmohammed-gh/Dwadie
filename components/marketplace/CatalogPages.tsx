// The page buttons under the products on /marketplace (17.44): Previous, up to
// five numbers and Next, in the middle, with "Showing 1 to 24 of 73" under
// them. The page keeps the page number.

import { ChevronLeft, ChevronRight } from "lucide-react";

type CatalogPagesProps = {
  page: number;
  pageCount: number;
  /** Runs with the number of the page to show. */
  onPageChange: (page: number) => void;
  /** e.g. "Showing 1 to 24 of 73 products". */
  summary: string;
};

// The most page number buttons shown at once.
const maxPageButtons = 5;

// ── Styles ───────────────────────────────────────────────────

const buttonStyles =
  "inline-flex min-h-10 min-w-10 items-center justify-center gap-1.5 rounded-lg px-2 text-sm font-semibold pointer-coarse:min-h-11";
const numberStyles = `${buttonStyles} text-foreground hover:bg-primary-soft`;
const currentStyles = `${buttonStyles} bg-forest text-surface`;
const stepStyles =
  `${buttonStyles} border border-border bg-surface text-foreground sm:px-3.5 ` +
  "enabled:hover:border-forest disabled:text-muted-foreground disabled:opacity-60";

// The page numbers to show as buttons: up to five, with the current page in
// the middle where possible. For example, page 7 of 20 shows 5, 6, 7, 8, 9;
// page 1 shows 1 to 5; page 20 shows 16 to 20.
function visiblePageNumbers(page: number, pageCount: number): number[] {
  const buttonCount = Math.min(pageCount, maxPageButtons);
  const lastPossibleFirst = pageCount - buttonCount + 1;
  const first = Math.max(1, Math.min(page - 2, lastPossibleFirst));
  return Array.from({ length: buttonCount }, (_, index) => first + index);
}

export function CatalogPages({ page, pageCount, onPageChange, summary }: CatalogPagesProps) {
  return (
    <nav aria-label="Product pages" className="mt-8 flex flex-col items-center gap-3">
      <div className="flex items-center gap-1 sm:gap-1.5">
        <button type="button" aria-label="Previous page" disabled={page === 1} onClick={() => onPageChange(page - 1)} className={stepStyles}>
          <ChevronLeft aria-hidden="true" className="size-4" />
          <span className="hidden sm:inline">Previous</span>
        </button>
        {visiblePageNumbers(page, pageCount).map((number) => {
          const isCurrent = number === page;
          return (
            <button
              key={number}
              type="button"
              aria-label={`Page ${number}`}
              aria-current={isCurrent ? "page" : undefined}
              onClick={() => onPageChange(number)}
              className={isCurrent ? currentStyles : numberStyles}
            >
              {number}
            </button>
          );
        })}
        <button type="button" aria-label="Next page" disabled={page === pageCount} onClick={() => onPageChange(page + 1)} className={stepStyles}>
          <span className="hidden sm:inline">Next</span>
          <ChevronRight aria-hidden="true" className="size-4" />
        </button>
      </div>
      <p role="status" className="text-xs text-muted-foreground">{summary}</p>
    </nav>
  );
}
