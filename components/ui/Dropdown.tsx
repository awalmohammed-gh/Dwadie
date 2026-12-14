"use client";

// Client Component (DDT1): it tracks whether the menu is open and moves focus.
// The panel uses the browser's Popover API, which already provides:
//   - the top layer (never clipped by a card or table)
//   - closing on a click outside and on Esc
//   - returning focus to the trigger button when it closes
// Stage 2.13a: panel, rows, opening and closing.
// Stage 2.13b: arrow keys, Home/End and type-to-jump (DD6, DDB1 to DDB4).

import {
  useId,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
  type ReactElement,
  type ToggleEvent,
} from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { IconButton } from "@/components/ui/IconButton";

// One row of the menu (DD2).
type DropdownItem =
  | {
      kind: "action";
      label: string;
      /** Runs when the row is chosen. The menu closes first. */
      onSelect: () => void;
      icon?: ReactElement;
      /** Red text, for actions such as "Cancel order" (DD4). */
      destructive?: boolean;
      disabled?: boolean;
    }
  | {
      kind: "link";
      label: string;
      href: string;
      icon?: ReactElement;
      disabled?: boolean;
    }
  | { kind: "separator" };

type DropdownProps = {
  /** Trigger text, e.g. "My account". With `icon`, it's read by screen readers only. */
  label: string;
  /** Makes the trigger an icon-only IconButton, e.g. <Ellipsis />. */
  icon?: ReactElement;
  /** Makes the trigger a round 44px button showing this, e.g. a 40px Avatar
      (4.5, CA6). With it, `label` is read by screen readers only. */
  triggerContent?: ReactElement;
  /** The rows, top to bottom. */
  items: DropdownItem[];
  /** Line the panel up with the button's left ("start", default) or right ("end") edge (DD5). */
  align?: "start" | "end";
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Panel styles ─────────────────────────────────────────────

// White panel, 1px edge, 12px corners, soft shadow (DD3).
// 180px to 280px wide, and never wider than the screen minus 32px.
const panelBox =
  "min-w-45 max-w-[min(17.5rem,calc(100vw-2rem))] rounded-xl border border-border " +
  "bg-surface p-1 text-foreground shadow-[0_8px_24px_rgb(23_34_30/0.12)]";

// Placement (DDT2), only in browsers that support CSS anchor positioning.
// Elsewhere the browser's default applies: the menu is centred on the screen, still usable.
//   inset-auto mx-0 → undo the browser's centring
//   my-1            → 4px gap from the button (above or below)
//   flip-block      → open above when there isn't room below
const panelPlacement =
  "supports-[anchor-name:--a]:inset-auto supports-[anchor-name:--a]:mx-0 " +
  "supports-[anchor-name:--a]:my-1 " +
  "supports-[anchor-name:--a]:[position-try-fallbacks:flip-block]";

// Below the button, starting at its left edge or ending at its right edge.
const panelAlignment: Record<"start" | "end", string> = {
  start: "supports-[anchor-name:--a]:[position-area:block-end_span-inline-end]",
  end: "supports-[anchor-name:--a]:[position-area:block-end_span-inline-start]",
};

// 100ms fade in and out. starting:open: is the look at the moment it opens.
// transition-discrete lets the fade finish before the panel is hidden.
// The reduced-motion safety net in globals.css makes it instant.
const panelFade =
  "opacity-0 open:opacity-100 starting:open:opacity-0 " +
  "transition-[opacity,display,overlay] duration-100 transition-discrete";

// ── Round trigger styles (4.5, CA6) ──────────────────────────

// Used only with triggerContent: a 44px circle around a 40px picture.
// Grey on hover and while pressed, which shows as a 2px grey ring round the
// picture; the global green outline on keyboard focus.
// align-top: a photo has no letters to line up with, so without it the
// button sits on the text line and leaves a 4px gap below (48px instead of 44px).
const roundTriggerStyles =
  "inline-flex size-11 shrink-0 items-center justify-center rounded-full align-top " +
  "transition-colors duration-150 hover:bg-muted active:bg-muted";

// ── Row styles ───────────────────────────────────────────────

// 40px rows, 44px on touch screens (DD3). 16px grey icons, 8px before the text.
const rowBase =
  "flex h-10 w-full items-center gap-2 rounded-lg px-3 text-left text-sm text-foreground " +
  "pointer-coarse:h-11 [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-muted-foreground";

// Keyboard focus: the global green outline, drawn inside the row (-2px).
const rowFocus = "focus-visible:-outline-offset-2";

// Grey hover. Buttons only when enabled. Links need no such check:
// a disabled link is drawn as a disabled button instead.
const buttonHover = "enabled:hover:bg-muted";
const linkHover = "hover:bg-muted";

// Red text and pale red hover: 5.30:1 even on hover (DD4).
const destructiveStyles =
  "text-error-hover enabled:hover:bg-error-soft [&_svg]:text-error-hover";

const disabledStyles = "disabled:cursor-not-allowed disabled:opacity-50";

const separatorStyles = "my-1 h-px bg-border";

// ── Keyboard helpers (DDB4) ──────────────────────────────────
// Plain functions with no React in them, so they are easy to read and test.

// Index of the row `step` places away (+1 or -1), wrapping round at either end.
// From the last row, +1 goes to the first; from the first, -1 goes to the last.
function wrapIndex(current: number, step: 1 | -1, count: number): number {
  return (current + step + count) % count;
}

// Index of the next label starting with `letter` (any case), searching after
// `current` and wrapping round. Returns -1 if no label matches.
// `current` can be -1, meaning no row has focus yet: the search starts at the top.
function indexOfNextLetter(
  labels: string[],
  current: number,
  letter: string,
): number {
  const wanted = letter.toLowerCase();
  for (let offset = 1; offset <= labels.length; offset++) {
    const index = (current + offset) % labels.length;
    const label = labels[index] ?? "";
    if (label.trim().toLowerCase().startsWith(wanted)) {
      return index;
    }
  }
  return -1;
}

// True for a single typed letter or digit with no Ctrl, Alt or Meta held,
// so shortcuts such as Ctrl+C are left alone. Space is not a letter here.
function isTypedLetter(event: KeyboardEvent): boolean {
  if (event.ctrlKey || event.altKey || event.metaKey) {
    return false;
  }
  return event.key.length === 1 && event.key !== " ";
}

// ── One row (helper, used only in this file) ─────────────────

type MenuRowProps = {
  item: Exclude<DropdownItem, { kind: "separator" }>;
  onChoose: () => void;
};

function MenuRow({ item, onChoose }: MenuRowProps) {
  const content = (
    <>
      {item.icon}
      <span>{item.label}</span>
    </>
  );

  // Disabled rows, of either kind, are disabled buttons: they can't be chosen,
  // and Tab skips them.
  if (item.disabled) {
    return (
      <button
        type="button"
        role="menuitem"
        disabled
        className={[rowBase, disabledStyles].join(" ")}
      >
        {content}
      </button>
    );
  }

  if (item.kind === "link") {
    return (
      <Link
        href={item.href}
        role="menuitem"
        // Out of the Tab order: the arrow keys move between rows (DDB1).
        tabIndex={-1}
        onClick={onChoose}
        className={[rowBase, rowFocus, linkHover].join(" ")}
      >
        {content}
      </Link>
    );
  }

  const actionClasses = [rowBase, rowFocus];
  if (item.destructive) {
    actionClasses.push(destructiveStyles);
  } else {
    actionClasses.push(buttonHover);
  }

  return (
    <button
      type="button"
      role="menuitem"
      // Out of the Tab order: the arrow keys move between rows (DDB1).
      tabIndex={-1}
      onClick={() => {
        // Close first, so focus is back on the trigger before the action runs
        // (the action might open something else, such as a modal).
        onChoose();
        item.onSelect();
      }}
      className={actionClasses.join(" ")}
    >
      {content}
    </button>
  );
}

// ── The dropdown ─────────────────────────────────────────────

export function Dropdown({
  label,
  icon,
  triggerContent,
  items,
  align = "start",
  className,
}: DropdownProps) {
  const id = useId();
  const triggerId = `${id}-trigger`;
  const panelId = `${id}-panel`;
  // Links the panel's position to the trigger (CSS anchor positioning, DDT2).
  const anchorName = `--dropdown-${id}`;

  const panelRef = useRef<HTMLDivElement>(null);

  // Mirrors the popover's real state, for aria-expanded on the trigger.
  // Updated only by the popover's own toggle event, so it can't drift.
  const [isOpen, setIsOpen] = useState(false);

  function closeMenu() {
    const panel = panelRef.current;
    if (panel !== null && panel.matches(":popover-open")) {
      // hidePopover also returns focus to the trigger.
      panel.hidePopover();
    }
  }

  // Which row gets focus when the menu opens (DDB3).
  // "last" only after ↑ on the trigger; reset to "first" every time it is used.
  const focusOnOpen = useRef<"first" | "last">("first");

  // The rows that can be chosen, top to bottom. Disabled rows are left out,
  // so every key skips them.
  function getEnabledRows(): HTMLElement[] {
    const panel = panelRef.current;
    if (panel === null) {
      return [];
    }
    const rows = panel.querySelectorAll<HTMLElement>(
      '[role="menuitem"]:not(:disabled)',
    );
    return Array.from(rows);
  }

  function focusEdgeRow(which: "first" | "last") {
    const rows = getEnabledRows();
    if (which === "first") {
      rows[0]?.focus();
    } else {
      rows[rows.length - 1]?.focus();
    }
  }

  function handleToggle(event: ToggleEvent<HTMLDivElement>) {
    const opened = event.newState === "open";
    setIsOpen(opened);
    if (opened) {
      focusEdgeRow(focusOnOpen.current);
      focusOnOpen.current = "first";
    }
  }

  // ↓ opens onto the first row, ↑ onto the last (DDB3).
  // Enter and Space are left to the button's normal click (first row).
  function handleTriggerKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    let which: "first" | "last";
    if (event.key === "ArrowDown") {
      which = "first";
    } else if (event.key === "ArrowUp") {
      which = "last";
    } else {
      return;
    }
    event.preventDefault(); // don't scroll the page

    const panel = panelRef.current;
    if (panel === null) {
      return;
    }
    if (panel.matches(":popover-open")) {
      // Already open (e.g. after a mouse click in Safari): just move focus in.
      focusEdgeRow(which);
    } else {
      // handleToggle focuses the row once the menu is open.
      focusOnOpen.current = which;
      panel.showPopover();
    }
  }

  // Keys inside the open menu (DDB2). Esc is handled by the Popover API.
  function handlePanelKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const rows = getEnabledRows();
    if (rows.length === 0) {
      return;
    }
    const focusedRow = document.activeElement;
    // -1 when no row has focus yet.
    const current = rows.findIndex((row) => row === focusedRow);

    // Tab and Shift+Tab: close, then let the browser move on from the trigger
    // (no preventDefault). Tab lands after the dropdown, Shift+Tab before it.
    if (event.key === "Tab") {
      closeMenu();
      return;
    }

    let next = -1;
    if (event.key === "ArrowDown") {
      next = wrapIndex(current, 1, rows.length);
    } else if (event.key === "ArrowUp") {
      // From "no row" (-1), ↑ should reach the last row, not the second to last.
      const start = current === -1 ? 0 : current;
      next = wrapIndex(start, -1, rows.length);
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = rows.length - 1;
    } else if (event.key === " " && focusedRow instanceof HTMLAnchorElement) {
      // Browsers open links with Enter only. Menus open them with Space too.
      event.preventDefault();
      focusedRow.click();
      return;
    } else if (isTypedLetter(event)) {
      const labels = rows.map((row) => row.textContent ?? "");
      next = indexOfNextLetter(labels, current, event.key);
    }

    if (next === -1) {
      return;
    }
    event.preventDefault(); // don't scroll the page
    rows[next]?.focus();
  }

  // Leaving the menu by any other way (e.g. clicking another focusable element) closes it.
  function handlePanelBlur(event: FocusEvent<HTMLDivElement>) {
    const panel = panelRef.current;
    const nextFocused = event.relatedTarget;

    // Nothing new has focus (e.g. a click on empty page, or Safari, which doesn't
    // focus buttons on click). A click outside is already handled by the popover.
    if (panel === null || nextFocused === null) {
      return;
    }
    // Focus moved to another row: stay open.
    if (nextFocused instanceof Node && panel.contains(nextFocused)) {
      return;
    }
    // Focus moved to the trigger: its own click opens or closes the menu.
    // Closing here too would make that click open it again.
    if (nextFocused instanceof HTMLElement && nextFocused.id === triggerId) {
      return;
    }
    closeMenu();
  }

  // Attributes shared by both kinds of trigger (DDT4).
  const triggerProps = {
    id: triggerId,
    popoverTarget: panelId,
    "aria-haspopup": "menu" as const,
    "aria-expanded": isOpen,
    "aria-controls": panelId,
    style: { anchorName },
    onKeyDown: handleTriggerKeyDown,
  };

  let trigger: ReactElement;
  if (triggerContent) {
    // Round trigger (4.5): the label names it, since the content is a picture.
    trigger = (
      <button
        type="button"
        aria-label={label}
        className={roundTriggerStyles}
        {...triggerProps}
      >
        {triggerContent}
      </button>
    );
  } else if (icon) {
    trigger = <IconButton label={label} icon={icon} {...triggerProps} />;
  } else {
    trigger = (
      <Button variant="outline" className="gap-2" {...triggerProps}>
        {label}
        <ChevronDown aria-hidden="true" className="size-4" />
      </Button>
    );
  }

  const panelClasses = [
    panelBox,
    panelPlacement,
    panelAlignment[align],
    panelFade,
  ].join(" ");

  return (
    <div className={["inline-block", className].filter(Boolean).join(" ")}>
      {trigger}

      <div
        ref={panelRef}
        id={panelId}
        popover="auto"
        role="menu"
        aria-labelledby={triggerId}
        onToggle={handleToggle}
        onKeyDown={handlePanelKeyDown}
        onBlur={handlePanelBlur}
        style={{ positionAnchor: anchorName }}
        className={panelClasses}
      >
        {/* The list never reorders, so the position is a stable key. */}
        {items.map((item, index) => {
          if (item.kind === "separator") {
            return (
              <div key={index} role="separator" className={separatorStyles} />
            );
          }
          return <MenuRow key={index} item={item} onChoose={closeMenu} />;
        })}
      </div>
    </div>
  );
}
