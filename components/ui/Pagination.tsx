import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Server Component (PGT1): no state; every control is a real link (PG1),
// so back, new tab, sharing and search engines all work.

type PaginationProps = {
  /** The page being shown, counting from 1. */
  currentPage: number;
  /** How many pages there are. With 1 page or fewer, nothing is shown (PG6). */
  totalPages: number;
  /** Builds the link for a page, e.g. (page) => `/products?q=rice&page=${page}`.
      A function, so the page can keep its other settings (search words, filters). */
  getPageHref: (page: number) => string;
  /** Name of the navigation area. Change it when a page has two paginations.
      Defaults to "Pagination". */
  label?: string;
  /** "store" has Previous and Next in a thin box and the current page in the
      store's colour, for a store website. Defaults to "plain". */
  look?: PaginationLook;
  className?: string;
};

type PaginationLook = "plain" | "store";

// A slot is a page number or a "…" gap. The two gaps have different names
// so React can tell them apart (each list item needs its own key).
type PageSlot = number | "gap-start" | "gap-end";

// The row always uses 7 slots, so it keeps the same width as you move (PG4).
const maxSlots = 7;

// ── Helpers (PGT3) ───────────────────────────────────────────

// Makes any number a real page between 1 and lastPage:
// decimals round down, NaN and Infinity become page 1.
function toPageNumber(value: number, lastPage: number): number {
  if (!Number.isFinite(value)) {
    return 1;
  }
  const wholeNumber = Math.floor(value);
  if (wholeNumber < 1) {
    return 1;
  }
  if (wholeNumber > lastPage) {
    return lastPage;
  }
  return wholeNumber;
}

// The page numbers from `first` to `last`, e.g. 3, 4, 5.
function pagesFrom(first: number, last: number): number[] {
  const pages: number[] = [];
  for (let page = first; page <= last; page++) {
    pages.push(page);
  }
  return pages;
}

// Which slots to show (PG4). Examples for 20 pages:
//   near the start → 1 2 3 4 5 … 20
//   in the middle  → 1 … 9 10 11 … 20
//   near the end   → 1 … 16 17 18 19 20
function getPageSlots(current: number, total: number): PageSlot[] {
  if (total <= maxSlots) {
    return pagesFrom(1, total);
  }
  if (current <= 4) {
    return [...pagesFrom(1, 5), "gap-end", total];
  }
  if (current >= total - 3) {
    return [1, "gap-start", ...pagesFrom(total - 4, total)];
  }
  return [1, "gap-start", current - 1, current, current + 1, "gap-end", total];
}

// ── Styles (PGT5) ────────────────────────────────────────────

// Spread out on phones, centred from 640px (PG5).
const listStyles = "flex items-center justify-between gap-1 sm:justify-center";

// Every control: 40px tall and at least 40px wide, 44px on touch screens,
// 10px corners, 14px semibold, equal-width digits (PG2).
const controlBase =
  "inline-flex h-10 min-w-10 items-center justify-center gap-1 rounded-control " +
  "text-sm font-semibold tabular-nums pointer-coarse:h-11 pointer-coarse:min-w-11";

// Side padding. Kept out of controlBase so the two never compete.
const numberPadding = "px-2";
const previousNextPadding = "px-3";

// Page numbers and Previous/Next: #17221E, #EEF2ED on hover and press (PG3).
const linkStyles =
  "text-foreground transition-colors duration-150 hover:bg-muted active:bg-muted";

// Current page: #113F36 with white text (PG3).
// The transparent border only shows in high contrast mode, where background
// colours are removed, so the current page still stands out (PG6).
const currentStyles = "border border-transparent text-surface";
const currentColours = { plain: "bg-primary", store: "bg-store-action" };

// Previous and Next: words alone, or in a thin box.
const previousNextShapes = {
  plain: "",
  store: "border border-foreground/25 aria-disabled:border-foreground/15",
};

// Previous/Next with nowhere to go: #829189 (PG3).
const unavailableStyles = "cursor-not-allowed text-input";

// "…" in #5B6C63, the same size as a page number (PG3).
const gapStyles =
  "inline-flex h-10 w-10 items-center justify-center text-sm text-muted-foreground " +
  "pointer-coarse:h-11";

// "Page 3 of 20" on phones only; page numbers from 640px only (PG5).
// Hidden items are hidden from screen readers too, so nothing is read twice.
const phoneSummaryStyles = "text-sm text-muted-foreground sm:hidden";
const wideOnlyStyles = "hidden sm:block";

// 16px chevrons.
const chevronStyles = "size-4";

// ── Parts ────────────────────────────────────────────────────

type PreviousNextProps = {
  direction: "previous" | "next";
  /** Where it goes, or undefined on the first/last page. */
  href: string | undefined;
  look: PaginationLook;
};

// "‹ Previous" or "Next ›". Screen readers hear "Previous page" / "Next page".
function PreviousNext({ direction, href, look }: PreviousNextProps) {
  const shape = `${controlBase} ${previousNextPadding} ${previousNextShapes[look]}`;
  let content: ReactNode;
  if (direction === "previous") {
    content = (
      <>
        <ChevronLeft aria-hidden="true" className={chevronStyles} />
        Previous<span className="sr-only"> page</span>
      </>
    );
  } else {
    content = (
      <>
        Next<span className="sr-only"> page</span>
        <ChevronRight aria-hidden="true" className={chevronStyles} />
      </>
    );
  }

  // Nowhere to go: still shown, so the row doesn't jump (PG3).
  // Without an href it isn't in the Tab order; role="link" and aria-disabled
  // let screen readers say "link, dimmed" (PGT4).
  if (href === undefined) {
    const classes = [shape, unavailableStyles].join(" ");
    return (
      <a role="link" aria-disabled="true" className={classes}>
        {content}
      </a>
    );
  }

  const classes = [shape, linkStyles].join(" ");
  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}

type PageNumberProps = {
  page: number;
  isCurrent: boolean;
  href: string;
  look: PaginationLook;
};

// A page number. The hidden "Page " makes screen readers say "Page 5"
// while the visible "5" stays part of the name, so voice control still works.
function PageNumber({ page, isCurrent, href, look }: PageNumberProps) {
  // The current page isn't a link: you're already on it (PG3).
  if (isCurrent) {
    const classes = [controlBase, numberPadding, currentStyles, currentColours[look]].join(" ");
    return (
      <span aria-current="page" className={classes}>
        <span className="sr-only">Page </span>
        {page}
      </span>
    );
  }

  const classes = [controlBase, numberPadding, linkStyles].join(" ");
  return (
    <Link href={href} className={classes}>
      <span className="sr-only">Page </span>
      {page}
    </Link>
  );
}

// ── Pagination ───────────────────────────────────────────────

export function Pagination({
  currentPage,
  totalPages,
  getPageHref,
  label = "Pagination",
  look = "plain",
  className,
}: PaginationProps) {
  // Bad totals (NaN, Infinity, 0, negatives) count as no pages.
  let pageCount = 0;
  if (Number.isFinite(totalPages)) {
    pageCount = Math.floor(totalPages);
  }

  // One page or fewer: nothing to move between (PG6).
  if (pageCount <= 1) {
    return null;
  }

  const current = toPageNumber(currentPage, pageCount);
  const slots = getPageSlots(current, pageCount);

  let previousHref: string | undefined;
  if (current > 1) {
    previousHref = getPageHref(current - 1);
  }

  let nextHref: string | undefined;
  if (current < pageCount) {
    nextHref = getPageHref(current + 1);
  }

  return (
    <nav aria-label={label} className={className}>
      <ul className={listStyles}>
        <li>
          <PreviousNext direction="previous" href={previousHref} look={look} />
        </li>

        <li className={phoneSummaryStyles}>
          Page {current} of {pageCount}
        </li>

        {slots.map((slot) => {
          // "…": hidden from screen readers, it means nothing read aloud (PG6).
          if (slot === "gap-start" || slot === "gap-end") {
            return (
              <li key={slot} aria-hidden="true" className={wideOnlyStyles}>
                <span className={gapStyles}>…</span>
              </li>
            );
          }

          return (
            <li key={slot} className={wideOnlyStyles}>
              <PageNumber
                page={slot}
                isCurrent={slot === current}
                href={getPageHref(slot)}
                look={look}
              />
            </li>
          );
        })}

        <li>
          <PreviousNext direction="next" href={nextHref} look={look} />
        </li>
      </ul>
    </nav>
  );
}
