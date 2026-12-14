import { Pagination } from "@/components/ui/Pagination";
import { formatCount } from "@/lib/dashboard";
import { tableFooter, tableSummary } from "@/components/admin/adminTableStyles";

// The line under each admin table: "Showing 11 to 20 of 24 businesses"
// on the left and the approved Pagination (2.24) on the right. On phones
// the two stack, centred. Server Component: no state.

type AdminTableFooterProps = {
  firstRowNumber: number;
  lastRowNumber: number;
  totalRows: number;
  /** What the rows are, in the plural, e.g. "businesses". */
  rowsName: string;
  currentPage: number;
  totalPages: number;
  /** The address of each page, keeping the search and filters. */
  getPageHref: (page: number) => string;
  /** The page links' name, e.g. "Businesses pages". */
  paginationLabel: string;
};

export function AdminTableFooter({
  firstRowNumber,
  lastRowNumber,
  totalRows,
  rowsName,
  currentPage,
  totalPages,
  getPageHref,
  paginationLabel,
}: AdminTableFooterProps) {
  return (
    <div className={tableFooter}>
      <p className={tableSummary}>
        Showing {formatCount(firstRowNumber)} to {formatCount(lastRowNumber)} of{" "}
        {formatCount(totalRows)} {rowsName}
      </p>
      {/* Pagination shows nothing when there is only one page. */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        getPageHref={getPageHref}
        label={paginationLabel}
      />
    </div>
  );
}
