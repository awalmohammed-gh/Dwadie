import { Badge } from "@/components/ui/Badge";
import { formatCedis } from "@/lib/format-price";
import { formatLongDate, type BillingRecord, type PaymentStatus } from "@/lib/subscription";
import type { BadgeVariant } from "@/lib/types";

// One payment (13.11): the date, the amount (with what it paid for under
// it), the payment reference and its status in the approved Badge (2.9).
//
// A table row from 640px. On phones the row becomes a small card: each
// value gets its own small label, as the table's column headings are
// hidden there (13.12). The roles keep it a table row for screen readers
// either way.
//
// Server Component: no state. Used inside BillingHistoryTable.

type BillingHistoryRowProps = {
  record: BillingRecord;
};

// Paid green, Failed red, Refunded grey.
const statusVariants: Record<PaymentStatus, BadgeVariant> = {
  Paid: "success",
  Failed: "error",
  Refunded: "neutral",
};

// ── Styles ───────────────────────────────────────────────────

// Phones: a card made of a 2 column grid, 16px inside, a line between
// cards. From 640px: an ordinary table row, lines between rows.
const rowStyles =
  "grid grid-cols-2 gap-x-4 gap-y-3 border-b border-border p-4 last:border-b-0 " +
  "sm:table-row sm:p-0";

// Each cell: from 640px, 16px left and right, 14px top and bottom, 14px
// text, in line with the others.
const cellStyles = "text-sm text-foreground sm:table-cell sm:px-4 sm:py-3.5 sm:align-middle";

// The reference in a monospaced font so its digits line up, grey.
const referenceStyles = "font-mono text-[13px] text-muted-foreground";

// The amount semibold, the description under it in 13px grey.
const amountStyles = "font-semibold tabular-nums";
const descriptionStyles = "mt-0.5 block text-[13px] text-muted-foreground";

// Phones only: the small grey label above each value. Hidden from screen
// readers, which hear the column heading instead.
const phoneLabelStyles = "mb-1 block text-xs text-muted-foreground sm:hidden";

export function BillingHistoryRow({ record }: BillingHistoryRowProps) {
  return (
    <tr role="row" className={rowStyles}>
      <td role="cell" className={cellStyles}>
        <span aria-hidden="true" className={phoneLabelStyles}>Date</span>
        <time dateTime={record.date}>{formatLongDate(record.date)}</time>
      </td>
      <td role="cell" className={cellStyles}>
        <span aria-hidden="true" className={phoneLabelStyles}>Amount</span>
        <span className={amountStyles}>{formatCedis(record.amount)}</span>
        <span className={descriptionStyles}>{record.description}</span>
      </td>
      <td role="cell" className={cellStyles}>
        <span aria-hidden="true" className={phoneLabelStyles}>Reference</span>
        <span className={referenceStyles}>{record.reference}</span>
      </td>
      <td role="cell" className={cellStyles}>
        <span aria-hidden="true" className={phoneLabelStyles}>Status</span>
        <Badge variant={statusVariants[record.status]}>{record.status}</Badge>
      </td>
    </tr>
  );
}
