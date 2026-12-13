import { Pencil } from "lucide-react";
import type { ReactNode } from "react";

// One detail on the review (6.15): a small grey label, the value under it in
// readable dark text, and an optional "Edit" on the right that goes back to
// the step where it was filled in.
//
// A <div> holding <dt> and <dd>, so it must sit inside a <dl>, as in the
// business review (6.16).
//
// Server-compatible (RI4) without onEdit; the review passes onEdit from the
// onboarding's Client Component.

type ReviewItemProps = {
  /** e.g. "Business name". */
  label: string;
  /** What was filled in. Leave empty for "Not added". Can be a picture. */
  value?: ReactNode;
  /** Called when Edit is pressed. Leave out for no Edit. */
  onEdit?: () => void;
  /** For layout only. */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// The row: 16px above and below, so rows in the review are evenly spaced.
const rowStyles = "py-4";

// The label (RI1): 13px grey, medium.
const labelStyles = "text-[0.8125rem] font-medium text-muted-foreground";

// The value line: the value on the left, Edit on the right, 16px apart.
const valueRowStyles = "mt-1 flex items-start justify-between gap-4";

// The value (RI2): 16px dark, long words wrap instead of spilling out.
// flex-1 gives it the row's free space, so a picture set to full width (the
// cover) has room to show.
const valueStyles = "min-w-0 flex-1 text-base break-words text-foreground";

// "Not added" (RI2): the same size in grey, so an empty optional detail
// reads as a choice, not a mistake.
const emptyValueStyles = "text-base text-muted-foreground";

// Edit (RI3): 14px green with a pencil, 44px tall, a pale grey behind it on
// hover. Pulled up and right so its text lines up with the value.
const editButtonStyles =
  "-my-2.5 -mr-3 inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-control px-3 " +
  "text-sm font-medium text-primary transition-colors hover:bg-muted";

function isEmpty(value: ReactNode): boolean {
  return value === undefined || value === null || value === "";
}

export function ReviewItem({ label, value, onEdit, className }: ReviewItemProps) {
  const rowClasses = [rowStyles, className].filter(Boolean).join(" ");

  let shownValue: ReactNode = <span className={emptyValueStyles}>Not added</span>;
  if (!isEmpty(value)) {
    shownValue = <div className={valueStyles}>{value}</div>;
  }

  return (
    <div className={rowClasses}>
      <dt className={labelStyles}>{label}</dt>
      <dd className={valueRowStyles}>
        {shownValue}
        {onEdit && (
          <button type="button" onClick={onEdit} className={editButtonStyles}>
            <Pencil aria-hidden="true" className="size-4" />
            Edit
            {/* "Edit business name", so each Edit has its own name. */}
            <span className="sr-only"> {label.toLowerCase()}</span>
          </button>
        )}
      </dd>
    </div>
  );
}
