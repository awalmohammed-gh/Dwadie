"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { SearchX } from "lucide-react";
import { AdminBusinessSearch } from "@/components/admin/AdminBusinessSearch";
import { AdminTableFooter } from "@/components/admin/AdminTableFooter";
import { UserTableRow } from "@/components/admin/UserTableRow";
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
  filterUsers,
  noUserFilters,
  pageOfRows,
  readUserFilters,
  userStatusDetails,
  userStatusOrder,
  usersHref,
  type AdminUser,
  type UserFilters,
} from "@/lib/admin";

// Every account on Dwadie (15.19): a search box, a status filter, and a
// white bordered table of people (15.18) with its pages.
//
// Like the businesses list, the search, filter and page are kept in the
// address (ADM7), e.g. /admin/users?q=kofi&status=active&page=2.
//
// Client Component: it reads the address and keeps the typed text.

type UserManagementTableProps = {
  users: AdminUser[];
};

// ── Styles ───────────────────────────────────────────────────

// The search box beside the status filter from 640px, stacked on phones.
const controlsStyles = "grid grid-cols-1 gap-3 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] sm:items-end";
const tableSpacing = "mt-5";
const emptyStyles = "px-4 py-10";

const columns = ["Name", "Business", "Status", "Joined"];

export function UserManagementTable({ users }: UserManagementTableProps) {
  // Reading the address waits inside Suspense, as the page is built ahead
  // of time. Until then the unfiltered first page shows.
  return (
    <Suspense fallback={<UsersView users={users} filters={noUserFilters} />}>
      <UsersFromAddress users={users} />
    </Suspense>
  );
}

function UsersFromAddress({ users }: UserManagementTableProps) {
  const searchParams = useSearchParams();
  return <UsersView users={users} filters={readUserFilters(searchParams)} />;
}

type UsersViewProps = {
  users: AdminUser[];
  filters: UserFilters;
};

function UsersView({ users, filters }: UsersViewProps) {
  const { searchText, setSearchText } = useAddressSearch(filters.query);

  const shownFilters: UserFilters = { ...filters, query: searchText.trim() };
  const matches = filterUsers(users, shownFilters);
  const page = pageOfRows(matches, shownFilters.page);

  function changeSearch(text: string) {
    setSearchText(text);
    replaceAddress(usersHref({ ...shownFilters, query: text.trim(), page: 1 }));
  }

  function changeStatus(status: UserFilters["status"]) {
    replaceAddress(usersHref({ ...shownFilters, status, page: 1 }));
  }

  function clearAll() {
    setSearchText("");
    replaceAddress(usersHref(noUserFilters));
  }

  return (
    <div>
      <div role="search" aria-label="Users" className={controlsStyles}>
        <AdminBusinessSearch
          label="Search users"
          placeholder="Name, email or business"
          value={searchText}
          onChange={changeSearch}
        />
        <Select
          label="Account status"
          value={filters.status}
          onChange={(event) => changeStatus(event.target.value as UserFilters["status"])}
        >
          <option value="all">All statuses</option>
          {userStatusOrder.map((status) => (
            <option key={status} value={status}>
              {userStatusDetails[status].label}
            </option>
          ))}
        </Select>
      </div>

      {/* Says how many match after each change, for screen readers. */}
      <p role="status" className="sr-only">
        {matches.length === 1 ? "1 user found" : `${matches.length} users found`}
      </p>

      {page.rows.length === 0 && (
        <div className={`${tablePanel} ${tableSpacing}`}>
          <EmptyState
            icon={<SearchX />}
            title="No users match"
            description="Try other words, or clear the search and filter to see everyone."
            action={
              <Button variant="outline" onClick={clearAll}>
                Clear search and filter
              </Button>
            }
            className={emptyStyles}
          />
        </div>
      )}

      {page.rows.length > 0 && (
        <div className={`${tablePanel} ${tableSpacing}`}>
          <table role="table" className={tableBase}>
            <caption className="sr-only">Users, newest first</caption>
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
              {page.rows.map((user) => (
                <UserTableRow key={user.id} user={user} />
              ))}
            </tbody>
          </table>
          <AdminTableFooter
            firstRowNumber={page.firstRowNumber}
            lastRowNumber={page.lastRowNumber}
            totalRows={page.totalRows}
            rowsName="users"
            currentPage={page.currentPage}
            totalPages={page.totalPages}
            getPageHref={(pageNumber) => usersHref({ ...shownFilters, page: pageNumber })}
            paginationLabel="Users pages"
          />
        </div>
      )}
    </div>
  );
}
