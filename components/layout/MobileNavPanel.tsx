"use client";

// Client Component (MPT1). It needs:
//   - usePathname(), to highlight the current area (as in DesktopNavLinks)
//   - useEffect, to listen for Esc anywhere on the page while open. When the menu
//     opens, focus stays on the ✕ button in the header (MP5), not inside the panel,
//     so a key listener on the panel alone would miss Esc.
// It has no state of its own: the mobile navbar (3.7) owns open/closed (MB4).

import { useEffect, type KeyboardEvent, type MouseEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AuthActions } from "@/components/layout/AuthActions";
import { isCurrentSection, mainNavLinks } from "@/lib/navigation";
import type { NavLink } from "@/lib/types";

type PanelPosition = "screen" | "inline";

type MobileNavPanelProps = {
  /** The panel's id. The menu button points at it with aria-controls (MB3). */
  id: string;
  /** Whether the panel is open. Owned by the mobile navbar (MB4). */
  open: boolean;
  /** Asks the owner to close the panel: Esc, a link tap, or Tabbing out (MP4). */
  onClose: () => void;
  /** The links to show. Left out, it shows the main navigation (mainNavLinks).
      The homepage passes its section links instead (3.36). */
  links?: NavLink[];
  /** "screen" (default): pinned under the 64px header, filling the screen (MP1).
      "inline": sits in the normal page flow. Preview only, so it fits in a frame. */
  position?: PanelPosition;
  /** Preview only, as in DesktopNavLinks: show a link as current. */
  currentPath?: string;
};

// ── Styles (MPT7) ────────────────────────────────────────────

// Where the panel sits (MP1).
//   screen → pinned from 64px below the top of the screen (under the mobile header)
//            to the bottom, full width, above the page content
//   inline → normal page flow, for the preview frame only
const positionStyles: Record<PanelPosition, string> = {
  screen: "fixed inset-x-0 top-16 bottom-0 z-40",
  inline: "relative",
};

// White column with 16px side padding. Scrolls by itself on very short screens (MP1, MP2).
const panelBase = "flex-col overflow-y-auto bg-surface px-4";

// 200ms fade and 8px slide (MP3, MPT4). transition-discrete keeps the panel
// displayed until the closing fade has finished, then hides it.
// The reduced-motion safety net in globals.css makes it instant.
const panelTransition =
  "transition-[opacity,translate,display] duration-200 transition-discrete";

// Closed: display:none, so it's invisible, skipped by Tab and not read by screen readers (MP6).
const closedStyles = "hidden opacity-0 -translate-y-2";

// Open: shown. starting: is how it looks at the first moment, so it fades in and slides down.
const openStyles =
  "flex opacity-100 translate-y-0 starting:opacity-0 starting:-translate-y-2";

// Stacked rows with 4px between them.
const listStyles = "flex flex-col gap-1 py-4";

// Every row: 48px tall, 16px text, 10px corners; the text sits 12px inside
// its rounded background (MP2).
const rowBase =
  "flex h-12 items-center rounded-control px-3 text-base transition-colors duration-150";

// Normal row: #17221E, #EEF2ED on hover and press (MP2).
const rowNormal = "font-medium text-foreground hover:bg-muted active:bg-muted";

// Current area: #113F36 semibold on #EEF2ED (MP2).
const rowCurrent = "bg-muted font-semibold text-primary";

// Account actions pushed to the bottom, with a #E2E8E3 line and 16px of space (MP2).
const actionsAreaStyles = "mt-auto border-t border-border py-4";

export function MobileNavPanel({
  id,
  open,
  onClose,
  links = mainNavLinks,
  position = "screen",
  currentPath,
}: MobileNavPanelProps) {
  // Hooks run on every render, so the address is always read, then replaced
  // by currentPath when the preview passes one (as in DesktopNavLinks).
  const addressPath = usePathname();
  let pathname = addressPath;
  if (currentPath !== undefined) {
    pathname = currentPath;
  }

  // Esc closes the menu (MP4). The listener exists only while the menu is open,
  // and is removed again when it closes (the function useEffect returns).
  useEffect(() => {
    if (!open) {
      return;
    }

    function handleEscape(event: globalThis.KeyboardEvent) {
      if (event.key !== "Escape") {
        return;
      }
      // If focus was inside the panel, move it to the menu button before the
      // panel hides, so keyboard users stay where they started (MP5).
      // The menu button is the element whose aria-controls names this panel.
      const panel = document.getElementById(id);
      const focusWasInside =
        panel !== null && panel.contains(document.activeElement);
      if (focusWasInside) {
        const menuButton = document.querySelector<HTMLElement>(
          `[aria-controls="${id}"]`,
        );
        menuButton?.focus();
      }
      onClose();
    }

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [open, id, onClose]);

  // Tapping any link closes the menu, then the link navigates as normal (MP4).
  // One handler on the panel covers the four navigation links and the two
  // AuthActions links, without changing the approved AuthActions.
  function handleClick(event: MouseEvent<HTMLDivElement>) {
    const target = event.target;
    if (target instanceof Element && target.closest("a") !== null) {
      onClose();
    }
  }

  // Tab (without Shift) on the panel's last link closes the menu (MP4).
  // The browser then moves focus on to the page as usual. Shift+Tab is
  // unaffected, so people can still go back up to the ✕ button.
  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "Tab" || event.shiftKey) {
      return;
    }
    const links = event.currentTarget.querySelectorAll("a");
    const lastLink = links[links.length - 1];
    if (event.target === lastLink) {
      onClose();
    }
  }

  let stateStyles = closedStyles;
  if (open) {
    stateStyles = openStyles;
  }

  // Lock the page's scrolling only when the real, screen-filling panel is
  // open (MPT6). The rule in globals.css looks for data-mobile-nav-open.
  const lockPageScroll = open && position === "screen";

  const panelClasses = [
    positionStyles[position],
    panelBase,
    panelTransition,
    stateStyles,
  ].join(" ");

  return (
    // Not a button or link itself: the click and key handlers only watch
    // the real links inside it.
    // `|| undefined` leaves the attribute out entirely when not locking.
    <div
      id={id}
      data-mobile-nav-open={lockPageScroll || undefined}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      className={panelClasses}
    >
      {/* The same name as the desktop row (NL5); only one is ever shown. */}
      <nav aria-label="Main">
        <ul className={listStyles}>
          {links.map((link) => {
            const isCurrent = isCurrentSection(pathname, link.href);

            let rowState = rowNormal;
            if (isCurrent) {
              rowState = rowCurrent;
            }

            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isCurrent ? "page" : undefined}
                  className={`${rowBase} ${rowState}`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Start selling on top, Sign in below, both full width (NA4). */}
      <div className={actionsAreaStyles}>
        <AuthActions layout="stacked" />
      </div>
    </div>
  );
}
