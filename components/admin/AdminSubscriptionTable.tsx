"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { SearchX } from "lucide-react";
import { AdminBusinessSearch } from "@/components/admin/AdminBusinessSearch";
import { AdminSubscriptionRow } from "@/components/admin/AdminSubscriptionRow";
import { AdminTableFooter } from "@/components/admin/AdminTableFooter";
import {
  tableBase,
  tableBodyGroup,
  tableHead,
  tableHeadCell,
  tablePanel,
} from "@/components/admin/adminTableStyles";
import { replaceAddress, useAddressSearch } from "@/components/admin/useAddressSearch";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { Select } from "@/components/ui/Select";
import {
  filterSubscriptions,
  noSubscriptionFilters,
  pageOfRows,
  readSubscriptionFilters,
  subscriptionStatusDetails,
  subscriptionStatusOrder,
  subscriptionsHref,
  type AdminSubscriptionRowData,
  type SubscriptionFilters,
} from "@/lib/admin";
import { subscriptionPlans } from "@/lib/subscription";

// Every business's subscription (15.29): a search box, plan and status
// filters, and a white bordered table (15.28) with its pages. The soonest
// expiry comes first, so what needs attention is at the top.
//
// Responsive: a table from 768px, small cards on phones. The search,
// filters and page are kept in the address (ADM7).
//
// Client Component: it reads the address and keeps the typed text.

type AdminSubscriptionTableProps = {
  subscriptions: AdminSubscriptionRowData[];
};

// ── Styles ───────────────────────────────────────────────────

// One column on phones; from 640px the search across the top and the
// two filters side by side under it; from 1024px all three in one row.
const controlsStyles =
  "grid grid-cols-1 gap-3 sm:grid-cols-2 sm:items-end " +
  "lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)]";
const searchCell = "sm:col-span-2 lg:col-span-1";
const tableSpacing = "mt-5";
const emptyStyles = "px-4 py-10";

const columns = ["Business", "Plan", "Started", "Expiry", "Status"];

export function AdminSubscriptionTable({ subscriptions }: AdminSubscriptionTableProps) {
  // Reading the address waits inside Suspense, as the page is built ahead
  // of time. Until then the unfiltered first page shows.
  return (
    <Suspense
      fallback={<SubscriptionsView subscriptions={subscriptions} filters={noSubscriptionFilters} />}
    >
      <SubscriptionsFromAddress subscriptions={subscriptions} />
    </Suspense>
  );
}

function SubscriptionsFromAddress({ subscriptions }: AdminSubscriptionTableProps) {
  const searchParams = useSearchParams();
  return (
    <SubscriptionsView
      subscriptions={subscriptions}
      filters={readSubscriptionFilters(searchParams)}
    />
  );
}

type SubscriptionsViewProps = {
  subscriptions: AdminSubscriptionRowData[];
  filters: SubscriptionFilters;
};

function SubscriptionsView({ subscriptions, filters }: SubscriptionsViewProps) {
  const { searchText, setSearchText } = useAddressSearch(filters.query);

  const shownFilters: SubscriptionFilters = { ...filters, query: searchText.trim() };
  const matches = filterSubscriptions(subscriptions, shownFilters);
  const page = pageOfRows(matches, shownFilters.page);

  function changeSearch(text: string) {
    setSearchText(text);
    replaceAddress(subscriptionsHref({ ...shownFilters, query: text.trim(), page: 1 }));
  }

  function changeFilter(change: Partial<SubscriptionFilters>) {
    replaceAddress(subscriptionsHref({ ...shownFilters, ...change, page: 1 }));
  }

  function clearAll() {
    setSearchText("");
    replaceAddress(subscriptionsHref(noSubscriptionFilters));
  }

  return (
    <div>
      <div role="search" aria-label="Subscriptions" className={controlsStyles}>
        <AdminBusinessSearch
          label="Search subscriptions"
          placeholder="Business name"
          value={searchText}
          onChange={changeSearch}
          className={searchCell}
        />
        <Select
          label="Plan"
          value={filters.plan}
          onChange={(event) =>
            changeFilter({ plan: event.target.value as SubscriptionFilters["plan"] })
          }
        >
          <option value="all">All plans</option>
          {subscriptionPlans.map((plan) => (
            <option key={plan.id} value={plan.id}>
              {plan.name}
            </option>
          ))}
        </Select>
        <Select
          label="Status"
          value={filters.status}
          onChange={(event) =>
            changeFilter({ status: event.target.value as SubscriptionFilters["status"] })
          }
        >
          <option value="all">All statuses</option>
          {subscriptionStatusOrder.map((status) => (
            <option key={status} value={status}>
              {subscriptionStatusDetails[status].label}
            </option>
          ))}
        </Select>
      </div>

      {/* Says how many match after each change, for screen readers. */}
      <p role="status" className="sr-only">
        {matches.length === 1 ? "1 subscription found" : `${matches.length} subscriptions found`}
      </p>

      {page.rows.length === 0 && (
        <div className={`${tablePanel} ${tableSpacing}`}>
          <EmptyState
            icon={<SearchX />}
            title="No subscriptions match"
            description="Try another name, or clear the search and filters to see them all."
            action={
              <Button variant="outline" onClick={clearAll}>
                Clear search and filters
              </Button>
            }
            className={emptyStyles}
          />
        </div>
      )}

      {page.rows.length > 0 && (
        <div className={`${tablePanel} ${tableSpacing}`}>
          <table role="table" className={tableBase}>
            <caption className="sr-only">Subscriptions, soonest expiry first</caption>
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
              {page.rows.map((subscription) => (
                <AdminSubscriptionRow key={subscription.businessId} subscription={subscription} />
              ))}
            </tbody>
          </table>
          <AdminTableFooter
            firstRowNumber={page.firstRowNumber}
            lastRowNumber={page.lastRowNumber}
            totalRows={page.totalRows}
            rowsName="subscriptions"
            currentPage={page.currentPage}
            totalPages={page.totalPages}
            getPageHref={(pageNumber) => subscriptionsHref({ ...shownFilters, page: pageNumber })}
            paginationLabel="Subscriptions pages"
          />
        </div>
      )}
    </div>
  );
}
