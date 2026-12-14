import { useId } from "react";
import { BillingHistoryRow } from "@/components/subscription/BillingHistoryRow";
import type { BillingRecord } from "@/lib/subscription";

// The vendor's past payments (13.12): a white bordered panel with a
// heading, then a table of payments (13.11), newest first.
//
// From 640px it is an ordinary table with grey column headings. On phones
// the headings are hidden and each payment becomes a small card with its
// own labels, so nothing has to scroll sideways. The table's roles are
// set on every part, because some browsers stop treating a table as a
// table once its display changes.
//
// With no payments yet, one grey line says so instead of an empty table.
//
// Server Component: no state.

type BillingHistoryTableProps = {
  records: BillingRecord[];
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// The panel: white, light edge, 12px corners. The table reaches its edges,
// so only the heading has padding. overflow-hidden keeps the corners
// round.
const panelStyles = "overflow-hidden rounded-xl border border-border bg-surface";

// 18px heading and a 14px grey line, 24px inside.
const headerStyles = "border-b border-border p-6";
const titleStyles = "font-heading text-lg font-semibold text-foreground";
const descriptionStyles = "mt-1 text-sm text-muted-foreground";

// Phones: the table is a plain block of cards. From 640px: a full width
// table.
const tableStyles = "block w-full text-left sm:table";

// The column headings: hidden on phones (but still read by screen
// readers); from 640px a pale grey band with 13px grey words.
const headStyles = "sr-only sm:not-sr-only sm:table-header-group sm:bg-muted";
const headCellStyles =
  "px-4 py-3 text-[13px] font-semibold text-muted-foreground";

// The rows draw their own lines between them.
const bodyStyles = "block sm:table-row-group";

// No payments: 14px grey, 24px inside.
const emptyStyles = "p-6 text-sm text-muted-foreground";

const columns = ["Date", "Amount", "Reference", "Status"];

export function BillingHistoryTable({ records, className }: BillingHistoryTableProps) {
  const headingId = useId();
  const panelClasses = [panelStyles, className].filter(Boolean).join(" ");

  return (
    <section aria-labelledby={headingId} className={panelClasses}>
      <div className={headerStyles}>
        <h2 id={headingId} className={titleStyles}>
          Billing history
        </h2>
        <p className={descriptionStyles}>Your plan payments, newest first.</p>
      </div>

      {records.length === 0 ? (
        <p className={emptyStyles}>No payments yet.</p>
      ) : (
        <table role="table" aria-labelledby={headingId} className={tableStyles}>
          <thead role="rowgroup" className={headStyles}>
            <tr role="row">
              {columns.map((column) => (
                <th key={column} role="columnheader" scope="col" className={headCellStyles}>
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody role="rowgroup" className={bodyStyles}>
            {records.map((record) => (
              <BillingHistoryRow key={record.reference} record={record} />
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
