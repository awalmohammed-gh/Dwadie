"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  AdminBusinessFilters,
  allFiltersOff,
  type BusinessFilterChoices,
} from "@/components/admin/AdminBusinessFilters";
import { AdminBusinessSearch } from "@/components/admin/AdminBusinessSearch";
import { AdminBusinessTable } from "@/components/admin/AdminBusinessTable";
import { AdminTableFooter } from "@/components/admin/AdminTableFooter";
import { replaceAddress, useAddressSearch } from "@/components/admin/useAddressSearch";
import { Button } from "@/components/ui/Button";
import {
  businessesHref,
  filterBusinesses,
  noBusinessFilters,
  pageOfRows,
  readBusinessFilters,
  type AdminBusiness,
  type BusinessFilters,
} from "@/lib/admin";

// The Businesses page's list: the search box (15.9), the filters (15.10)
// and the table (15.12) with its pages, working together.
//
// The search, filters and page are kept in the address (ADM7), e.g.
// /admin/businesses?q=ama&status=active&page=2, so a filtered list can be
// shared, reloaded, or returned to with Back. The page numbers are plain
// links (the approved Pagination). Typing and choosing a filter update the
// address in place and go back to page 1.
//
// Client Component: it reads the address and keeps the typed text.

type AdminBusinessDirectoryProps = {
  businesses: AdminBusiness[];
};

// ── Styles ───────────────────────────────────────────────────

// The search above the filters, then the table, 16px and 20px apart.
const controlsStyles = "flex flex-col gap-4";
const tableSpacing = "mt-5";

export function AdminBusinessDirectory({ businesses }: AdminBusinessDirectoryProps) {
  // The page is built ahead of time, before anyone's address is known, so
  // reading the address must wait inside Suspense (Next.js useSearchParams
  // guide). Until then the unfiltered first page shows.
  return (
    <Suspense fallback={<DirectoryView businesses={businesses} filters={noBusinessFilters} />}>
      <DirectoryFromAddress businesses={businesses} />
    </Suspense>
  );
}

function DirectoryFromAddress({ businesses }: AdminBusinessDirectoryProps) {
  const searchParams = useSearchParams();
  const filters = readBusinessFilters(searchParams);
  return <DirectoryView businesses={businesses} filters={filters} />;
}

type DirectoryViewProps = {
  businesses: AdminBusiness[];
  /** The search, filters and page from the address. */
  filters: BusinessFilters;
};

function DirectoryView({ businesses, filters }: DirectoryViewProps) {
  const { searchText, setSearchText } = useAddressSearch(filters.query);

  // The list follows the typed text straight away, and the rest of the
  // address.
  const shownFilters: BusinessFilters = { ...filters, query: searchText.trim() };
  const matches = filterBusinesses(businesses, shownFilters);
  const page = pageOfRows(matches, shownFilters.page);

  function changeSearch(text: string) {
    setSearchText(text);
    replaceAddress(businessesHref({ ...shownFilters, query: text.trim(), page: 1 }));
  }

  function changeFilters(choices: BusinessFilterChoices) {
    replaceAddress(businessesHref({ ...shownFilters, ...choices, page: 1 }));
  }

  function clearAll() {
    setSearchText("");
    replaceAddress(businessesHref(noBusinessFilters));
  }

  const choices: BusinessFilterChoices = {
    category: filters.category,
    status: filters.status,
    plan: filters.plan,
  };

  let emptyAction;
  if (searchText !== "" || !allFiltersOff(choices)) {
    emptyAction = (
      <Button variant="outline" onClick={clearAll}>
        Clear search and filters
      </Button>
    );
  }

  return (
    <div>
      <div role="search" aria-label="Businesses" className={controlsStyles}>
        <AdminBusinessSearch value={searchText} onChange={changeSearch} />
        <AdminBusinessFilters value={choices} onChange={changeFilters} />
      </div>

      {/* Says how many match after each change, for screen readers. */}
      <p role="status" className="sr-only">
        {matches.length === 1 ? "1 business found" : `${matches.length} businesses found`}
      </p>

      <AdminBusinessTable
        businesses={page.rows}
        caption="Businesses, newest first"
        emptyAction={emptyAction}
        className={tableSpacing}
        footer={
          <AdminTableFooter
            firstRowNumber={page.firstRowNumber}
            lastRowNumber={page.lastRowNumber}
            totalRows={page.totalRows}
            rowsName="businesses"
            currentPage={page.currentPage}
            totalPages={page.totalPages}
            getPageHref={(pageNumber) => businessesHref({ ...shownFilters, page: pageNumber })}
            paginationLabel="Businesses pages"
          />
        }
      />
    </div>
  );
}
