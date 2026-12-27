import type { ReactNode } from "react";
import { CheckCircle2, Download, EyeOff, Trash2, X } from "lucide-react";

// What can be done with the chosen products (18.1). It stands at the bottom
// of the screen while the list scrolls, so nothing in the list moves when the
// first product is chosen.

type ProductSelectionBarProps = {
  count: number;
  onPublish: () => void;
  onUnpublish: () => void;
  onDownload: () => void;
  onDelete: () => void;
  onClear: () => void;
};

// ── Styles ───────────────────────────────────────────────────

// Phones: the count above, the four actions in a row under it. Wider: one row.
const barStyles =
  "rounded-xl bg-forest p-2 text-surface shadow-[0_12px_32px_rgb(23_34_30/0.28)] " +
  "sm:flex sm:items-center sm:gap-2 sm:pl-4";
const countRowStyles = "flex items-center justify-between pl-2 sm:contents";
const actionsStyles =
  "mt-1 grid grid-cols-4 gap-1 border-t border-surface/15 pt-1 sm:mt-0 sm:ml-auto sm:flex " +
  "sm:border-t-0 sm:pt-0";

// Phones: the icon above its word.
const actionStyles =
  "flex min-h-13 flex-col items-center justify-center gap-1 rounded-lg px-1 text-xs " +
  "font-semibold transition-colors duration-150 hover:bg-surface/12 " +
  "focus-visible:outline-surface sm:min-h-11 sm:flex-row sm:gap-2 sm:px-3 sm:text-sm " +
  "[&_svg]:size-4.5 [&_svg]:shrink-0";
const clearStyles =
  "grid size-11 shrink-0 place-items-center rounded-lg transition-colors duration-150 " +
  "hover:bg-surface/12 focus-visible:outline-surface sm:order-last";

export function ProductSelectionBar({
  count,
  onPublish,
  onUnpublish,
  onDownload,
  onDelete,
  onClear,
}: ProductSelectionBarProps) {
  return (
    <div role="group" aria-label="Chosen products" className={barStyles}>
      <div className={countRowStyles}>
        <p role="status" className="text-sm font-semibold tabular-nums">
          {count} selected
        </p>
        <button type="button" onClick={onClear} aria-label="Clear selection" className={clearStyles}>
          <X aria-hidden="true" className="size-5" />
        </button>
      </div>

      <div className={actionsStyles}>
        <SelectionAction icon={<CheckCircle2 aria-hidden="true" />} onClick={onPublish}>
          Publish
        </SelectionAction>
        <SelectionAction icon={<EyeOff aria-hidden="true" />} onClick={onUnpublish}>
          Unpublish
        </SelectionAction>
        <SelectionAction icon={<Download aria-hidden="true" />} onClick={onDownload}>
          Download
        </SelectionAction>
        <SelectionAction icon={<Trash2 aria-hidden="true" />} onClick={onDelete}>
          Delete
        </SelectionAction>
      </div>
    </div>
  );
}

type SelectionActionProps = {
  icon: ReactNode;
  onClick: () => void;
  children: string;
};

function SelectionAction({ icon, onClick, children }: SelectionActionProps) {
  return (
    <button type="button" onClick={onClick} className={actionStyles}>
      {icon}
      {children}
    </button>
  );
}
