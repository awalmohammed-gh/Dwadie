import type { Ref } from "react";
import { Button } from "@/components/ui/Button";

// The end of each settings tab (12.16, ST9): "Cancel" and "Save changes",
// on the right from 640px. On phones both are full width, Save on top,
// where a thumb reaches it first.
//
// Both stay off until something changes (ST5). "Save changes" sends the
// tab's form; "Cancel" puts back the last saved values. A short message on
// the left says what happened.
//
// Pressing either turns both off, which would drop the keyboard's place on
// the page, so the tab's form moves it to that message instead.
//
// Server Component: no state. The tab's form keeps it.

type SaveSettingsActionsProps = {
  /** Whether anything differs from the last saved values. */
  hasChanges: boolean;
  /** Puts back the last saved values. */
  onCancel: () => void;
  /** The message after saving, e.g. "Changes saved." Empty for none. */
  statusMessage: string;
  /** Shows the message in red, for changes that could not be saved. */
  isProblem?: boolean;
  /** Lets the tab's form move the keyboard to the message. */
  statusRef?: Ref<HTMLParagraphElement>;
  /** The save button's words. Defaults to "Save changes". */
  saveLabel?: string;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// Phones: the message, then the buttons stacked. From 640px: the message on
// the left, the buttons on the right, one line.
const rowStyles =
  "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between";

// The message: 14px green (red for a problem), with room kept even when empty, so nothing
// moves when it appears. No focus ring: the keyboard only rests on it
// after a button is pressed, and it can't be tabbed to.
const statusStyles = "min-h-5 text-sm font-medium focus:outline-none";

// Phones: stacked, Save on top (column-reverse puts the second button
// first). From 640px: side by side, Cancel first, 12px apart.
const buttonsStyles = "flex flex-col-reverse gap-3 sm:flex-row";

// Full width on phones, their own width from 640px.
const buttonWidth = "w-full sm:w-auto";

export function SaveSettingsActions({
  hasChanges,
  onCancel,
  statusMessage,
  isProblem = false,
  statusRef,
  saveLabel = "Save changes",
  className,
}: SaveSettingsActionsProps) {
  let rowClasses = rowStyles;
  if (className !== undefined) {
    rowClasses = `${rowStyles} ${className}`;
  }

  let statusColour = "text-success";
  if (isProblem) {
    statusColour = "text-error";
  }

  return (
    <div className={rowClasses}>
      {/* Always on the page, so screen readers read the message when it
          appears. */}
      <p ref={statusRef} role="status" tabIndex={-1} className={`${statusStyles} ${statusColour}`}>
        {statusMessage}
      </p>

      <div className={buttonsStyles}>
        <Button
          variant="outline"
          onClick={onCancel}
          disabled={!hasChanges}
          className={buttonWidth}
        >
          Cancel
        </Button>
        <Button type="submit" disabled={!hasChanges} className={buttonWidth}>
          {saveLabel}
        </Button>
      </div>
    </div>
  );
}
