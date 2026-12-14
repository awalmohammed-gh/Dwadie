// Styles shared by the admin tables (15.12, 15.19 and 15.29), so the
// three look the same. Plain class lists, no React.
//
// Each table is an ordinary table from 768px. On phones the column
// headings are hidden and each row becomes a small card with its own
// labels, so nothing has to scroll sideways (the same idea as the
// approved billing history table, 13.12). The table's roles are set on
// every part, because some browsers stop treating a table as a table once
// its display changes.

// The panel: white, light edge, 12px corners. overflow-hidden keeps the
// corners round.
export const tablePanel = "overflow-hidden rounded-xl border border-border bg-surface";

// Phones: a plain block of cards. From 768px: a full width table.
export const tableBase = "block w-full text-left md:table";

// The column headings: hidden on phones (still read by screen readers);
// from 768px a pale grey band with 13px grey words.
export const tableHead = "sr-only md:not-sr-only md:table-header-group md:bg-muted";
export const tableHeadCell =
  "px-4 py-3 text-[13px] font-semibold whitespace-nowrap text-muted-foreground";

export const tableBodyGroup = "block md:table-row-group";

// Phones: a card made of a 2 column grid, 16px inside, a line between
// cards. From 768px: an ordinary table row with lines between rows.
export const tableRow =
  "grid grid-cols-2 gap-x-4 gap-y-3 border-b border-border p-4 last:border-b-0 " +
  "md:table-row md:p-0";

// Each cell: from 768px, 16px at the sides and 14px above and below,
// 14px text, lined up in the middle.
export const tableCell =
  "min-w-0 text-sm text-foreground md:table-cell md:px-4 md:py-3.5 md:align-middle";

// A cell that takes both columns of the phone card, e.g. the name.
export const tableWideCell = "col-span-2";

// Phones only: the small grey label above each value. Hidden from screen
// readers, which hear the column heading instead.
export const phoneLabel = "mb-1 block text-xs text-muted-foreground md:hidden";

// A second line in 13px grey under a value, e.g. an email under a name.
export const secondLine = "mt-0.5 block truncate text-[13px] text-muted-foreground";

// The line under the table: "Showing 1 to 10 of 24", and the pages.
export const tableFooter =
  "flex flex-col items-center gap-3 border-t border-border px-4 py-4 " +
  "sm:flex-row sm:justify-between";
export const tableSummary = "text-sm text-muted-foreground";
