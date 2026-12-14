"use client";

// The dashboard sidebar on screens narrower than 1024px (7.7): the header's
// menu button opens it as a 280px white drawer from the left, over a dark
// overlay, with a close button.
//
// The admin area (Phase 15) uses the same drawer in forest green, with its
// own name: tone="forest" and label="Admin menu".
//
// Client Component: it remembers whether the drawer is open.
//
// Built from approved pieces (MD1):
//   - MobileMenuButton (3.6) is the button that opens it
//   - IconButton draws the close button
//   - the browser's own <dialog>, opened with showModal(), the same way as the
//     approved Modal. That already gives the top layer, an inert page behind,
//     closing on Esc, and focus moving in and back out.
//
// The links inside come from the server as `children` (SidebarContent), so
// the drawer and the desktop sidebar always match.

import {
  useEffect,
  useId,
  useRef,
  useState,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
} from "react";
import { X } from "lucide-react";
import { MobileMenuButton } from "@/components/layout/MobileMenuButton";
import { IconButton } from "@/components/ui/IconButton";

// "light" is the vendor dashboard's white drawer. "forest" is the admin
// area's dark green one (Phase 15, ADM3).
type DrawerTone = "light" | "forest";

type MobileSidebarDrawerProps = {
  /** What the drawer shows: the sidebar's content. */
  children: ReactNode;
  /** The drawer's name for screen readers. Defaults to "Dashboard menu". */
  label?: string;
  /** Its colours. Defaults to "light". */
  tone?: DrawerTone;
};

// ── Styles ───────────────────────────────────────────────────

// Only below 1024px. From 1024px the desktop sidebar is always visible.
const buttonVisibility = "lg:hidden";

// Fixed to the left edge, full height, 280px wide (MD2).
// max-w keeps a 48px strip of overlay showing on very narrow phones, so
// there's always somewhere to tap to close it.
// m-0 and max-h-none undo the browser's centring of dialogs.
const drawerPlacement =
  "fixed inset-y-0 left-0 m-0 h-dvh max-h-none w-70 max-w-[calc(100%-3rem)]";

// No border, a soft shadow on its open edge.
const drawerShape = "border-0 p-0 shadow-[8px_0_24px_rgb(23_34_30/0.16)]";

// Its colours: white with dark text, or forest green with white text.
const drawerColours: Record<DrawerTone, string> = {
  light: "bg-surface text-foreground",
  forest: "bg-primary text-surface",
};

// Dark overlay: #17221E at 50%, the same as the approved Modal.
const overlayColour = "backdrop:bg-foreground/50";

// Slides in from the left in 200ms, and back out when closing.
// starting:open: is the look at the moment it opens.
// The reduced-motion safety net in globals.css makes it instant.
const drawerSlide =
  "-translate-x-full open:translate-x-0 starting:open:-translate-x-full " +
  "transition-[translate,display,overlay] duration-200 transition-discrete";

// The overlay fades in and out alongside.
const overlayFade =
  "backdrop:opacity-0 open:backdrop:opacity-100 starting:open:backdrop:opacity-0 " +
  "backdrop:transition-[opacity,display,overlay] backdrop:duration-200 " +
  "backdrop:transition-discrete";

// The sidebar content scrolls inside the drawer when it's taller than the screen.
const scrollArea = "relative h-full overflow-y-auto";

// The close button in the top-right corner, level with the logo.
//   light  → both start 24px from the top
//   forest → centred in the admin brand's 68px bar (12px from the top)
const closeButtonPosition: Record<DrawerTone, string> = {
  light: "absolute top-6 right-3",
  forest: "absolute top-3 right-3",
};

// On forest green the close button's grey icon and grey hover would be
// hard to see, so it turns white, with a faint white hover and the lime
// focus outline used on dark green. The ! makes these win over
// IconButton's own grey colours.
const closeButtonColours: Record<DrawerTone, string> = {
  light: "",
  forest:
    "text-surface! enabled:hover:bg-surface/10! enabled:hover:text-surface! " +
    "enabled:active:bg-surface/10! focus-visible:outline-accent",
};

export function MobileSidebarDrawer({
  children,
  label = "Dashboard menu",
  tone = "light",
}: MobileSidebarDrawerProps) {
  const [open, setOpen] = useState(false);
  const drawerId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Whether the current click started on the overlay (same check as Modal).
  const pressStartedOnOverlay = useRef(false);

  // Keep the <dialog> in step with `open`.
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

  function closeDrawer() {
    setOpen(false);
  }

  // A press on the <dialog> element itself is a press on the overlay,
  // because the content inside covers the whole drawer.
  function handlePointerDown(event: PointerEvent<HTMLDialogElement>) {
    pressStartedOnOverlay.current = event.target === event.currentTarget;
  }

  function handleClick(event: MouseEvent<HTMLDialogElement>) {
    const releasedOnOverlay = event.target === event.currentTarget;
    const clickedOverlay = pressStartedOnOverlay.current && releasedOnOverlay;

    const target = event.target as HTMLElement;
    const choseLink = target.closest("a") !== null;

    // Close on an overlay click, and when a link is chosen, so the drawer
    // isn't left open over the page the link goes to (MD3).
    if (clickedOverlay || choseLink) {
      closeDrawer();
    }
    pressStartedOnOverlay.current = false;
  }

  const dialogClasses = [
    drawerPlacement,
    drawerShape,
    drawerColours[tone],
    overlayColour,
    drawerSlide,
    overlayFade,
  ].join(" ");

  return (
    <>
      <MobileMenuButton
        open={open}
        onClick={() => setOpen(!open)}
        controls={drawerId}
        className={buttonVisibility}
      />

      <dialog
        id={drawerId}
        ref={dialogRef}
        aria-label={label}
        // The dialog's own close event (Esc, or close() from the effect)
        // keeps `open` in step.
        onClose={closeDrawer}
        onPointerDown={handlePointerDown}
        onClick={handleClick}
        className={dialogClasses}
      >
        <div className={scrollArea}>
          {children}

          {/* Last in the code but shown top-right: showModal() focuses the
              first control, so focus starts on the logo, at the top, and Tab
              still reaches Close. Same order as the approved Modal. */}
          <IconButton
            label="Close menu"
            icon={<X />}
            onClick={closeDrawer}
            className={`${closeButtonPosition[tone]} ${closeButtonColours[tone]}`}
          />
        </div>
      </dialog>
    </>
  );
}
