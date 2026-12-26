import Link from "next/link";
import type { StoreCategoryLink } from "@/lib/types";

// The store's categories as a row of pill links above the products on
// the shop and category pages (16.22, 16.23): "All" (the shop) and one per
// category. The page being shown is filled with the store's colour and
// named "current page" for screen readers. On phones the row scrolls
// sideways instead of wrapping onto many lines.
//
// Server Component: plain links.

type StoreCategoryLinksProps = {
  categories: StoreCategoryLink[];
  /** The shop's address, for "All". */
  shopHref: string;
  /** The category being shown, or undefined on the shop (then "All" is). */
  currentSlug?: string;
  /** For layout only (outer spacing). */
  className?: string;
};

// One row that scrolls sideways when it is too wide, 8px between pills.
// The -mx and px let the pills scroll to the screen's edges on phones.
const rowStyles = "-mx-4 flex gap-2 overflow-x-auto overscroll-x-none px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0";

// Each pill: 40px tall, fully rounded, 14px medium, a light border.
const pillStyles =
  "inline-flex min-h-10 shrink-0 items-center rounded-full border px-4 text-sm " +
  "font-medium whitespace-nowrap transition-colors duration-150";

// Not current: white with a grey border, darker on hover.
const pillIdleStyles = "border-border bg-surface text-foreground hover:border-input";

// Current: filled with the store's colour, white words.
const pillCurrentStyles = "border-store-primary bg-store-primary text-surface";

export function StoreCategoryLinks({
  categories,
  shopHref,
  currentSlug,
  className,
}: StoreCategoryLinksProps) {
  if (categories.length === 0) {
    return null;
  }

  const pills = [
    { key: "all", label: "All", href: shopHref, isCurrent: currentSlug === undefined },
    ...categories.map((category) => ({
      key: category.slug,
      label: category.name,
      href: category.href,
      isCurrent: category.slug === currentSlug,
    })),
  ];

  let rowClasses = rowStyles;
  if (className !== undefined) {
    rowClasses = `${rowStyles} ${className}`;
  }

  return (
    <nav aria-label="Categories">
      <ul role="list" className={rowClasses}>
        {pills.map((pill) => {
          let classes = `${pillStyles} ${pillIdleStyles}`;
          if (pill.isCurrent) {
            classes = `${pillStyles} ${pillCurrentStyles}`;
          }
          return (
            <li key={pill.key}>
              <Link
                href={pill.href}
                aria-current={pill.isCurrent ? "page" : undefined}
                className={classes}
              >
                {pill.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
