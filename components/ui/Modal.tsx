"use client";

// Client Component (MOT1): it opens and closes from the page's state.
// Built on the browser's own <dialog>, opened with showModal(), which already provides:
//   - the top layer (drawn above everything)
//   - an inert page behind: it can't be clicked, focused or read by screen readers
//   - closing on Esc
//   - moving focus inside on opening, and back to the opening button on closing

import {
  useEffect,
  useId,
  useRef,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
} from "react";
import { X } from "lucide-react";
import { IconButton } from "@/components/ui/IconButton";

type ModalProps = {
  /** Whether the modal is shown. The page owns this state. */
  open: boolean;
  /** Called whenever the modal closes or asks to close: ✕, Esc, an overlay click,
      and also after the page itself sets `open` to false. Use it only to set
      `open` to false. Don't treat it as "the user cancelled". */
  onClose: () => void;
  /** Required heading; also the dialog's name for screen readers (MO3). */
  title: string;
  /** Optional grey line under the title; read after the title. */
  description?: string;
  /** The body. Only this part scrolls when the modal is too tall (MO1). */
  children?: ReactNode;
  /** The buttons. Put the main action LAST: it ends up on the right,
      and on top on phones (MO4). */
  footer?: ReactNode;
  /** Set false for forms, so a stray click doesn't lose typing (MO6). Defaults to true. */
  closeOnOverlayClick?: boolean;
  /** Maximum panel width: "440" (default, 440px), "480" (480px for form
      dialogs such as 9.10) or "960" (for products side by side, 17.58). Not
      used by placement "side". */
  maxWidth?: ModalWidth;
  /** "centre" (default): a box in the middle of the screen. "side": as tall as
      the screen and sliding in from the right, with the marketplace's larger
      title; it fills a phone (the marketplace's cart, 17.43). "bottom": a sheet
      that slides up from the bottom edge (the phone's categories, 17.52). */
  placement?: "centre" | "side" | "bottom";
};

type ModalWidth = "440" | "480" | "960";

// ── Styles ───────────────────────────────────────────────────

// Both placements: white, no border, soft shadow (MO1).
// p-0: the panel inside holds the padding, so every click on the <dialog>
// itself is a click on the overlay (MOT5).
const dialogBase =
  "max-h-none border-0 bg-surface p-0 text-foreground shadow-[0_16px_48px_rgb(23_34_30/0.2)]";

// The box in the middle: 16px corners.
// 440px wide at most, and 16px from each screen edge on phones.
const centreBox = "m-auto w-[calc(100%-2rem)] rounded-2xl";

// The panel at the side: the whole screen on phones, 448px wide from 640px.
// dvh follows phone address bars.
const sideBox = "my-0 mr-0 ml-auto h-dvh w-full max-w-none sm:max-w-md";

// The sheet at the bottom: as wide as the screen, with rounded top corners.
const bottomBox = "mx-auto mt-auto mb-0 w-full max-w-none rounded-t-2xl sm:max-w-xl";

const dialogMaxWidths: Record<ModalWidth, string> = {
  "440": "max-w-110",
  "480": "max-w-120",
  "960": "max-w-240",
};

// Dark overlay: #17221E at 50% (MO2).
const overlayColour = "backdrop:bg-foreground/50";

// 150ms fade and slight grow when opening, and the reverse when closing.
// starting:open: is the look at the moment it opens.
// transition-discrete lets the fade finish before the dialog is hidden.
// The reduced-motion safety net in globals.css makes it instant.
const panelFade =
  "opacity-0 scale-95 open:opacity-100 open:scale-100 " +
  "starting:open:opacity-0 starting:open:scale-95 " +
  "transition-[opacity,scale,display,overlay] duration-150 transition-discrete";

// The side panel slides in from the right over 250ms, and back out.
const sideSlide =
  "translate-x-full open:translate-x-0 starting:open:translate-x-full " +
  "transition-[translate,display,overlay] duration-250 ease-out transition-discrete";

// The sheet slides up from the bottom edge, and back down.
const bottomSlide =
  "translate-y-full open:translate-y-0 starting:open:translate-y-full " +
  "transition-[translate,display,overlay] duration-250 ease-out transition-discrete";

// The overlay fades in and out the same way.
const overlayFade =
  "backdrop:opacity-0 open:backdrop:opacity-100 starting:open:backdrop:opacity-0 " +
  "backdrop:transition-[opacity,display,overlay] backdrop:duration-150 " +
  "backdrop:transition-discrete";

// 24px padding, a column of title, description, body and footer.
// In the middle: never taller than the visible screen minus 32px.
// At the side: as tall as the screen, clear of the iPhone home bar.
// At the bottom: as tall as what is in it, up to 85% of the screen.
const panelLayout = "relative flex flex-col";
const panelSizes = {
  centre: "max-h-[calc(100dvh-2rem)] p-6",
  side: "h-full p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] sm:px-6",
  bottom: "max-h-[85dvh] px-4 pt-5 pb-[calc(1rem+env(safe-area-inset-bottom))] sm:px-6",
};

// 20px heading, or 24px and extra bold at the side. pr-10 keeps a
// long title clear of the ✕ button.
const titleStyles = {
  centre: "pr-10 font-heading text-xl font-semibold text-foreground",
  side: "pr-10 font-heading text-2xl leading-tight font-extrabold tracking-tight text-foreground",
  bottom: "pr-10 font-heading text-xl leading-tight font-extrabold tracking-tight text-foreground",
};

const descriptionStyles = "mt-1 text-sm text-muted-foreground";

// Only the body scrolls (MO1), and never the page behind it. min-h-0 lets it
// shrink inside the column.
const bodyStyles = "mt-4 min-h-0 flex-1 overflow-y-auto overscroll-contain";

// Footer (MO4):
//   phones   → stacked, full width; flex-col-reverse puts the LAST button (main action) on top
//   ≥ 640px  → one row, right-aligned, main action on the right
const footerStyles =
  "mt-6 flex flex-col-reverse gap-3 [&>*]:w-full " +
  "sm:flex-row sm:justify-end sm:[&>*]:w-auto";

// ✕ in the top-right corner, lined up with the 24px padding.
const closeButtonPosition = "absolute top-3 right-3";

export function Modal({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  closeOnOverlayClick = true,
  maxWidth = "440",
  placement = "centre",
}: ModalProps) {
  const id = useId();
  const titleId = `${id}-title`;
  const descriptionId = `${id}-description`;

  const dialogRef = useRef<HTMLDialogElement>(null);

  // Whether the current click started on the overlay (MOT5).
  const pressStartedOnOverlay = useRef(false);

  // Keep the dialog in step with the page's `open` state (MOT2).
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
  // because the panel inside covers the whole box.
  function handlePointerDown(event: PointerEvent<HTMLDialogElement>) {
    pressStartedOnOverlay.current = event.target === event.currentTarget;
  }

  // Close only if both the press and the release were on the overlay.
  // Without the press check, selecting text inside and releasing outside
  // would close the modal by accident.
  function handleClick(event: MouseEvent<HTMLDialogElement>) {
    const releasedOnOverlay = event.target === event.currentTarget;
    if (
      closeOnOverlayClick &&
      pressStartedOnOverlay.current &&
      releasedOnOverlay
    ) {
      onClose();
    }
    pressStartedOnOverlay.current = false;
  }

  let placementClasses = [centreBox, dialogMaxWidths[maxWidth], panelFade];
  if (placement === "side") {
    placementClasses = [sideBox, sideSlide];
  }
  if (placement === "bottom") {
    placementClasses = [bottomBox, bottomSlide];
  }
  const dialogClasses = [dialogBase, ...placementClasses, overlayColour, overlayFade].join(" ");

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
      // The dialog's own close event (Esc, or close() from the effect)
      // tells the page, so its state always follows (MOT2).
      onClose={onClose}
      onPointerDown={handlePointerDown}
      onClick={handleClick}
      className={dialogClasses}
    >
      <div className={`${panelLayout} ${panelSizes[placement]}`}>
        <h2 id={titleId} className={titleStyles[placement]}>
          {title}
        </h2>

        {description && (
          <p id={descriptionId} className={descriptionStyles}>
            {description}
          </p>
        )}

        <div className={bodyStyles}>{children}</div>

        {footer && <div className={footerStyles}>{footer}</div>}

        {/* Last in the code but shown top-right (MOT4): showModal() focuses the
            first control, so focus starts on the first input or the safe footer
            button, not on ✕. Tab still reaches ✕, as the last stop. */}
        <IconButton
          label="Close"
          icon={<X />}
          onClick={onClose}
          className={closeButtonPosition}
        />
      </div>
    </dialog>
  );
}
