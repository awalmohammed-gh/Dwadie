// One quick action's look, shared by the rows that open a page
// (QuickActionItem) and the row that copies the store link
// (ShareStoreLinkItem).

// The whole row is the link or button: 10px above and below, 6px at the sides, 8px
// corners, light grey on hover (QA2), 13.5px text.
// Keyboard focus: the global green outline, drawn inside the row.
export const rowStyles =
  "flex items-center gap-3 rounded-lg px-1.5 py-2.5 text-[13.5px] font-medium text-foreground " +
  "transition-colors duration-150 hover:bg-muted/70 focus-visible:-outline-offset-2";

// 32px pale green tile (#EDF4EF) with a 16px dark green icon.
export const iconTileStyles =
  "inline-flex size-8 shrink-0 items-center justify-center rounded-lg " +
  "bg-[#edf4ef] text-primary [&_svg]:size-4";

// The label takes the free space, pushing the arrow to the right edge.
export const labelStyles = "min-w-0 flex-1";

// 16px grey arrow.
export const arrowStyles = "size-4 shrink-0 text-muted-foreground";
