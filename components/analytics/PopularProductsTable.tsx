"use client";

import { useId } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PopularProductRow } from "@/components/analytics/PopularProductRow";
import { useDashboardHref } from "@/components/dashboard/VendorDashboardProvider";
import type { PopularProduct } from "@/lib/analytics";

// The most viewed products in the chosen period (14.8): a white card with
// a heading and a table of product rows (14.7). The column headings and
// the numbers line up on the right, every digit the same width, so the
// figures are easy to compare down a column. "All products" links to the
// products page.
//
// On a narrow phone the table scrolls sideways inside the card rather
// than squashing the names.
//
// Client Component: the open shop's address reaches it through React context.

type PopularProductsTableProps = {
  products: PopularProduct[];
  /** e.g. "Last 30 days", for the line under the heading. */
  periodLabel: string;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

const cardStyles = "rounded-xl border border-border bg-surface p-5 sm:p-6";

// The heading on the left, "All products" on the right.
const headerRow = "flex items-start justify-between gap-3";
const titleStyles = "font-heading text-lg font-semibold text-foreground";
const descriptionStyles = "mt-0.5 text-[13px] text-muted-foreground";

// 13px green text link with an arrow, underlined on hover, 44px tall.
const linkStyles =
  "inline-flex min-h-11 shrink-0 items-center gap-1 rounded-xs text-[13px] font-semibold " +
  "text-primary underline-offset-4 hover:underline";

// The table, 12px under the heading; at least 360px wide, scrolling
// sideways when the card is narrower.
const scrollBox = "mt-3 overflow-x-auto";
const tableStyles = "w-full min-w-90 border-collapse text-left";

// 12px grey column headings; the number columns lined up on the right.
const headCellStyles = "pb-2.5 text-xs font-medium text-muted-foreground";
const numberHeadStyles = `${headCellStyles} pl-4 text-right`;

export function PopularProductsTable({ products, periodLabel, className }: PopularProductsTableProps) {
  const headingId = useId();
  const dashboardHref = useDashboardHref();
  const cardClasses = [cardStyles, className].filter(Boolean).join(" ");

  return (
    <section aria-labelledby={headingId} className={cardClasses}>
      <div className={headerRow}>
        <div>
          <h2 id={headingId} className={titleStyles}>
            Popular products
          </h2>
          <p className={descriptionStyles}>Most viewed, {periodLabel.toLowerCase()}.</p>
        </div>
        <Link href={dashboardHref("/products")} className={linkStyles}>
          All products
          <ArrowRight aria-hidden="true" className="size-3.5" />
        </Link>
      </div>

      <div className={scrollBox}>
        <table aria-labelledby={headingId} className={tableStyles}>
          <thead>
            <tr>
              <th scope="col" className={headCellStyles}>
                Product
              </th>
              <th scope="col" className={numberHeadStyles}>
                Views
              </th>
              <th scope="col" className={numberHeadStyles}>
                WhatsApp attempts
              </th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <PopularProductRow key={product.id} product={product} />
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
