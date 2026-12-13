import { useId, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

// One group of filter options with a heading that opens and closes it (4.19),
// e.g. "Price" or "Business".
//
// Server-compatible (FS4): built on the browser's <details> and <summary>,
// like the approved FaqItem. The browser handles clicks, Enter and Space, and
// tells screen readers whether the group is expanded, with no JavaScript.

type FilterSectionProps = {
  /** The heading, e.g. "Price". */
  title: string;
  /** Open at first. Defaults to true, so every filter is visible (FS3). */
  defaultOpen?: boolean;
  /** The options: FilterCheckbox rows, a PriceRangeFilter and so on. */
  children: ReactNode;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// The group (FS1): a 1px line under each one except the last, so a column of
// groups reads as one list. group lets the chevron follow the open state.
const sectionStyles = "group border-b border-border last:border-b-0";

// The heading row (FS1): 14px semibold, 16px above and below (52px tall),
// chevron on the right. list-none and the marker rule hide the browser's own
// triangle (the second is for Safari).
const summaryStyles =
  "flex cursor-pointer list-none items-center justify-between gap-3 rounded-sm py-4 " +
  "text-sm leading-5 font-semibold text-foreground " +
  "[&::-webkit-details-marker]:hidden";

// The 16px chevron: points down when closed, up when open.
const chevronStyles =
  "size-4 shrink-0 text-muted-foreground transition-transform duration-200 " +
  "group-open:rotate-180 motion-reduce:transition-none";

// The options, with 16px under them (FS1).
const contentStyles = "pb-4";

// ── Component ────────────────────────────────────────────────

export function FilterSection({
  title,
  defaultOpen = true,
  children,
  className,
}: FilterSectionProps) {
  const titleId = useId();
  const sectionClasses = [sectionStyles, className].filter(Boolean).join(" ");

  return (
    <details open={defaultOpen} className={sectionClasses}>
      <summary id={titleId} className={summaryStyles}>
        {title}
        <ChevronDown aria-hidden="true" className={chevronStyles} />
      </summary>

      {/* A named group, so screen readers hear "Price, group" when they move
          into the options (FS2). */}
      <div role="group" aria-labelledby={titleId} className={contentStyles}>
        {children}
      </div>
    </details>
  );
}
