import type { ReactElement, ReactNode } from "react";
import { SearchX } from "lucide-react";
import { AdminBusinessRow } from "@/components/admin/AdminBusinessRow";
import {
  tableBase,
  tableBodyGroup,
  tableHead,
  tableHeadCell,
  tablePanel,
} from "@/components/admin/adminTableStyles";
import { EmptyState } from "@/components/ui/EmptyState";
import type { AdminBusiness } from "@/lib/admin";

// The businesses table (15.12): a white bordered panel holding a table of
// businesses (15.11) and, under it, the count and pages.
//
// With no matching businesses, the approved EmptyState says so instead of
// an empty table, with a way to clear the search.
//
// Server Component: no state. AdminBusinessDirectory gives it one page of
// rows and the footer; the overview uses it without a footer.

type AdminBusinessTableProps = {
  businesses: AdminBusiness[];
  /** The table's name for screen readers, e.g. "Businesses". */
  caption: string;
  /** The count and pages under the table (AdminTableFooter). */
  footer?: ReactNode;
  /** A button for the empty state, e.g. "Clear search and filters". */
  emptyAction?: ReactElement;
  /** For layout only (outer spacing). */
  className?: string;
};

const columns = ["Business", "Owner", "Subscription", "Status", "Joined"];

// No matches: the empty state, 40px inside.
const emptyStyles = "px-4 py-10";

export function AdminBusinessTable({
  businesses,
  caption,
  footer,
  emptyAction,
  className,
}: AdminBusinessTableProps) {
  const panelClasses = [tablePanel, className].filter(Boolean).join(" ");

  if (businesses.length === 0) {
    return (
      <div className={panelClasses}>
        <EmptyState
          icon={<SearchX />}
          title="No businesses match"
          description="Try other words, or clear the search and filters to see every business."
          action={emptyAction}
          className={emptyStyles}
        />
      </div>
    );
  }

  return (
    <div className={panelClasses}>
      <table role="table" className={tableBase}>
        <caption className="sr-only">{caption}</caption>
        <thead role="rowgroup" className={tableHead}>
          <tr role="row">
            {columns.map((column) => (
              <th key={column} role="columnheader" scope="col" className={tableHeadCell}>
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup" className={tableBodyGroup}>
          {businesses.map((business) => (
            <AdminBusinessRow key={business.id} business={business} />
          ))}
        </tbody>
      </table>
      {footer}
    </div>
  );
}
