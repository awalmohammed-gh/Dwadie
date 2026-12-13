"use client";

// The filters on phones and tablets (4.23): a white sheet that slides up from
// the bottom, with rounded top corners, the filter controls scrolling in the
// middle, and a footer that stays put with "Clear all" and "Show 8 products".
//
// A new component rather than the approved Modal (MS1): Modal is a centred
// box. This uses the same browser <dialog> the Modal uses, opened with
// showModal(), which already gives: drawn above everything, the page behind
// can't be clicked, focused or read, Esc closes, and focus returns to the
// Filters button on closing. Modal is unchanged.
//
// Changes apply straight away (MS3), as in the desktop sidebar: the count on
// "Show 8 products" follows every tick, and the button just closes the sheet.

import {
  useEffect,
  useId,
  useRef,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
} from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { IconButton } from "@/components/ui/IconButton";

type MobileFilterSheetProps = {
  /** Whether the sheet is shown. The page owns this state. */
  open: boolean;
  /** Runs whenever the sheet closes or asks to close: ✕, Esc, a tap on the
      dark overlay, or "Show 8 products". Use it to set `open` to false. */
  onClose: () => void;
  /** How many products the current filters show, for the main button. */
  resultCount: number;
  /** How many filters are on. "Clear all" is disabled at 0. */
  activeCount: number;
  /** Runs when "Clear all" is pressed. */
  onClearAll: () => void;
  /** The filter controls, e.g. <FilterGroups>. */
  children: ReactNode;
};

// ── Styles ───────────────────────────────────────────────────

// The sheet (MS1): fixed to the bottom edge, full width, white, 16px top
// corners, at most 85% of the screen's height (dvh follows phone address
// bars). mt-auto and mb-0 move the dialog from the centre to the bottom.
// p-0: the panel inside holds the padding, so a press on the <dialog> itself
// is a press on the overlay.
const sheetStyles =
  "mx-0 mt-auto mb-0 w-full max-w-none max-h-[85dvh] rounded-t-2xl border-0 bg-surface " +
  "p-0 text-foreground shadow-[0_-8px_32px_rgb(23_34_30/0.16)]";

// Dark overlay: #17221E at 50%, like the Modal.
const overlayColour = "backdrop:bg-foreground/50";

// Slides up over 200ms when opening and down when closing (MS2).
// starting:open: is the look at the moment it opens. The reduced-motion
// safety net in globals.css makes it instant.
const sheetSlide =
  "translate-y-full open:translate-y-0 starting:open:translate-y-full " +
  "transition-[translate,display,overlay] duration-200 ease-out transition-discrete";

const overlayFade =
  "backdrop:opacity-0 open:backdrop:opacity-100 starting:open:backdrop:opacity-0 " +
  "backdrop:transition-[opacity,display,overlay] backdrop:duration-200 " +
  "backdrop:transition-discrete";

// Header, scrolling controls and footer in a column as tall as the sheet.
const panelStyles = "flex max-h-[85dvh] flex-col";

// The header (MS1): "Filters" and ✕, a line under them.
const headerStyles =
  "flex min-h-14 shrink-0 items-center justify-between gap-3 border-b border-border pr-2 pl-4";

const titleStyles = "font-heading text-lg font-semibold text-foreground";

// Only the controls scroll (MS1). min-h-0 lets them shrink inside the column.
// overscroll-contain stops the page behind from scrolling at the ends.
const bodyStyles = "min-h-0 flex-1 overflow-y-auto overscroll-contain px-4";

// The footer stays put (MS1): a line above, 16px padding, plus the phone's
// safe area at the bottom. Two buttons sharing the width, the main one on the
// right and wider.
const footerStyles =
  "flex shrink-0 gap-3 border-t border-border px-4 pt-4 " +
  "pb-[calc(1rem+env(safe-area-inset-bottom))]";

// ── Component ────────────────────────────────────────────────

// "Show 8 products", "Show 1 product", "Show 0 products" (MS4).
function showButtonLabel(count: number): string {
  if (count === 1) {
    return "Show 1 product";
  }
  return `Show ${count} products`;
}

export function MobileFilterSheet({
  open,
  onClose,
  resultCount,
  activeCount,
  onClearAll,
  children,
}: MobileFilterSheetProps) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Whether the current press started on the overlay.
  const pressStartedOnOverlay = useRef(false);

  // Keep the dialog in step with the page's `open` state, as the Modal does.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog === null) {
      return;
    }
    if (open && !dialog.open) {
      dialog.showModal();
    }
    if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // A press on the <dialog> element itself is a press on the overlay,
  // because the panel inside covers the whole sheet.
  function handlePointerDown(event: PointerEvent<HTMLDialogElement>) {
    pressStartedOnOverlay.current = event.target === event.currentTarget;
  }

  // Close only if both the press and the release were on the overlay, so
  // dragging from inside the sheet to outside doesn't close it by accident.
  function handleClick(event: MouseEvent<HTMLDialogElement>) {
    const releasedOnOverlay = event.target === event.currentTarget;
    if (pressStartedOnOverlay.current && releasedOnOverlay) {
      onClose();
    }
    pressStartedOnOverlay.current = false;
  }

  const sheetClasses = [sheetStyles, overlayColour, sheetSlide, overlayFade].join(" ");

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      // The dialog's own close event (Esc, or close() from the effect) tells
      // the page, so its state always follows.
      onClose={onClose}
      onPointerDown={handlePointerDown}
      onClick={handleClick}
      className={sheetClasses}
    >
      <div className={panelStyles}>
        <div className={headerStyles}>
          <h2 id={titleId} className={titleStyles}>
            Filters
          </h2>
          <IconButton label="Close filters" icon={<X />} onClick={onClose} />
        </div>

        <div className={bodyStyles}>{children}</div>

        <div className={footerStyles}>
          <Button
            variant="outline"
            onClick={onClearAll}
            disabled={activeCount === 0}
            className="flex-1"
          >
            Clear all
          </Button>
          <Button onClick={onClose} className="flex-2">
            {showButtonLabel(resultCount)}
          </Button>
        </div>
      </div>
    </dialog>
  );
}
