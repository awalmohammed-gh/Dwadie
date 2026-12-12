import Link from "next/link";
import { ChevronRight } from "lucide-react";

// Server Component (BCT1): no state; the parent levels are real links.

type BreadcrumbItem = {
  label: string;
  href: string;
};

type BreadcrumbsProps = {
  /** The levels above this page, top first (e.g. Home, Electronics, Phones). Each is a link. */
  items: BreadcrumbItem[];
  /** The current page's name. Shown last, darker, not a link (BC2). */
  current: string;
  /** Name of the navigation area. Defaults to "Breadcrumb". */
  label?: string;
  className?: string;
};

// ── Styles (BCT4) ────────────────────────────────────────────

// 13px text with 20px lines (BC1). 0.8125rem is 13px, written in rem so it grows
// if someone sets a larger browser font size.
// flex-wrap: a long trail wraps between items, with 4px between lines (BC6).
const listStyles =
  "flex flex-wrap items-start gap-y-1 text-[0.8125rem] leading-5";

// One item: its separator and its name stay together (BCT3).
// min-w-0 lets a long name wrap inside the item.
const itemStyles = "flex min-w-0 items-start";

// 14px #829189 chevron, 4px each side (BC3).
// mt-[5px] centres it on the first line of text (2px padding + 3px between a
// 14px icon and a 20px line), so it stays beside the first line when a name wraps.
const separatorStyles = "mx-1 mt-[5px] size-3.5 shrink-0 text-input";

// Parent links: #64756C, #17221E and underlined on hover (BC2).
//   py-0.5          → 24px tall, the WCAG 2.2 AA minimum target size (BC5)
//   rounded-sm      → soft corners on the focus outline
//   wrap-break-word → a very long word wraps instead of running off the screen
const linkStyles =
  "rounded-sm py-0.5 text-muted-foreground underline-offset-2 " +
  "transition-colors duration-150 hover:text-foreground hover:underline " +
  "active:text-foreground wrap-break-word";

// Current page: #17221E, medium weight (BC2).
// The same 2px padding keeps it in line with the links.
const currentStyles = "py-0.5 font-medium text-foreground wrap-break-word";

// High contrast mode needs no extra classes: browsers give real links the
// system link colour and plain text the system text colour (BC7).

export function Breadcrumbs({
  items,
  current,
  label = "Breadcrumb",
  className,
}: BreadcrumbsProps) {
  // Only the current page: there's nowhere to go back to (BC7).
  if (items.length === 0) {
    return null;
  }

  return (
    <nav aria-label={label} className={className}>
      <ol className={listStyles}>
        {/* The list never changes order, so the position is a safe key. */}
        {items.map((item, index) => (
          <li key={index} className={itemStyles}>
            {/* No separator before the first item. */}
            {index > 0 && <Separator />}
            <Link href={item.href} className={linkStyles}>
              {item.label}
            </Link>
          </li>
        ))}

        <li className={itemStyles}>
          <Separator />
          <span aria-current="page" className={currentStyles}>
            {current}
          </span>
        </li>
      </ol>
    </nav>
  );
}

// "›" between items. Hidden from screen readers, so it isn't read as
// "greater than" (BC3); the ordered list already gives the order.
function Separator() {
  return <ChevronRight aria-hidden="true" className={separatorStyles} />;
}
