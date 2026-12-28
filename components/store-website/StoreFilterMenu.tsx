"use client";

import { useId, useState, type ReactNode } from "react";

// A filter on a store's shop page that opens its choices under its button (Tech,
// 17.58, and Artisan, 17.60). The browser closes them on Esc, a press outside,
// or when another opens.
//
// Client Component: it says whether the choices are open.

type StoreFilterMenuProps = {
  /** e.g. "Price". */
  label: string;
  /** What the button shows. */
  buttonWords: ReactNode;
  /** The template's own button. */
  buttonStyles: string;
  /** The choices. */
  children: ReactNode;
};

// Under its button where the browser can place it, or else in the middle.
const panelStyles =
  "w-72 max-w-[calc(100vw-2rem)] max-h-96 overflow-y-auto overscroll-contain rounded-xl border " +
  "border-border bg-surface px-4 py-3 text-foreground shadow-[0_12px_32px_rgb(15_31_58/0.16)] " +
  "supports-[anchor-name:--a]:inset-auto supports-[anchor-name:--a]:mx-0 " +
  "supports-[anchor-name:--a]:my-1.5 supports-[anchor-name:--a]:[position-area:block-end_span-inline-end] " +
  "supports-[anchor-name:--a]:[position-try-fallbacks:flip-inline,flip-block]";

export function StoreFilterMenu({
  label,
  buttonWords,
  buttonStyles,
  children,
}: StoreFilterMenuProps) {
  const id = useId();
  const [isOpen, setIsOpen] = useState(false);
  const panelId = `${id}-choices`;
  const anchorName = `--filter-${id}`;

  return (
    <>
      <button
        type="button"
        popoverTarget={panelId}
        aria-expanded={isOpen}
        aria-controls={panelId}
        style={{ anchorName }}
        className={buttonStyles}
      >
        {buttonWords}
      </button>
      <div
        id={panelId}
        popover="auto"
        role="group"
        aria-label={label}
        onToggle={(event) => setIsOpen(event.newState === "open")}
        style={{ positionAnchor: anchorName }}
        className={panelStyles}
      >
        {children}
      </div>
    </>
  );
}
