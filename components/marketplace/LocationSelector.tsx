"use client";

// The marketplace header's location button (4.1). Shows where the shopper is
// browsing ("Shopping in Accra") and opens a small white panel to change it.
//
// Client Component (LCS7): it remembers the chosen location and opens the
// panel. The panel uses the browser's Popover API, like the approved Dropdown,
// which already provides:
//   - the top layer (never clipped by the header)
//   - closing on a click outside and on Esc
//   - returning focus to the button when it closes
//
// Interaction model (LCS5): a simple "disclosure". The button opens and
// closes the panel; the rows are plain buttons you Tab through. With nine
// locations that is easy to use and needs no custom arrow-key code.
//
// For now the choice only changes what the button shows. Nothing is filtered
// by location yet; onLocationChange is there for a later component.

import { useId, useRef, useState, type FocusEvent, type ToggleEvent } from "react";
import { Check, ChevronDown, MapPin } from "lucide-react";
import { allOfGhana, marketplaceLocations } from "@/lib/locations";

type LocationSelectorProps = {
  /** The location chosen at first. Defaults to "All of Ghana". */
  defaultLocation?: string;
  /** Runs after the shopper chooses a location, with its name. */
  onLocationChange?: (location: string) => void;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Button styles (LCS1, LCS2) ───────────────────────────────

// At least 44px tall, 8px corners, at most 220px wide. Grey on hover; the
// global green outline shows on keyboard focus.
const triggerStyles =
  "inline-flex min-h-11 max-w-55 items-center gap-2 rounded-lg px-2 py-1 text-left " +
  "transition-colors hover:bg-muted";
// 20px map pin, dark green.
const pinStyles = "size-5 shrink-0 text-primary";
// The two lines of text. min-w-0 lets the location shorten with "…".
const textStyles = "flex min-w-0 flex-col";
// "Shopping in": 12px grey (5.57:1 on white, 4.92:1 on the grey hover).
const labelStyles = "text-xs leading-4 text-muted-foreground";
// The chosen location: 14px semibold, cut short with "…" if too long.
const locationStyles = "truncate text-sm font-semibold leading-5 text-foreground";
// 16px chevron; turned upside down while the panel is open.
const chevronStyles = "size-4 shrink-0 text-muted-foreground transition-transform";
const chevronOpenStyles = `${chevronStyles} rotate-180`;

// ── Panel styles (LCS3) ──────────────────────────────────────

// White, 1px edge, 12px corners, the approved Dropdown's soft shadow.
// 240px wide, never wider than the screen minus 32px.
const panelBox =
  "w-60 max-w-[calc(100vw-2rem)] rounded-xl border border-border bg-surface p-1 " +
  "text-foreground shadow-[0_8px_24px_rgb(23_34_30/0.12)]";

// Placement, the same as the Dropdown, only in browsers that support CSS
// anchor positioning. Elsewhere the panel is centred on the screen, still usable.
//   inset-auto mx-0 → undo the browser's centring
//   my-1            → 4px gap from the button
//   position-area   → below the button, starting at its left edge
//   fallbacks, tried in turn when the panel doesn't fit (4.6, MH6):
//     flip-block             → open above when there isn't room below
//     flip-inline            → line up with the button's right edge when
//                              there isn't room to the right (the header puts
//                              the button at the right edge on phones)
//     flip-block flip-inline → both
const panelPlacement =
  "supports-[anchor-name:--a]:inset-auto supports-[anchor-name:--a]:mx-0 " +
  "supports-[anchor-name:--a]:my-1 " +
  "supports-[anchor-name:--a]:[position-area:block-end_span-inline-end] " +
  "supports-[anchor-name:--a]:[position-try-fallbacks:flip-block,flip-inline,flip-block_flip-inline]";

// 100ms fade in and out, like the Dropdown. The reduced-motion safety net in
// globals.css makes it instant.
const panelFade =
  "opacity-0 open:opacity-100 starting:open:opacity-0 " +
  "transition-[opacity,display,overlay] duration-100 transition-discrete";

const panelStyles = [panelBox, panelPlacement, panelFade].join(" ");

// ── Row styles (LCS4) ────────────────────────────────────────

// 44px rows, 14px text, grey on hover. The keyboard outline is drawn inside
// the row (-2px), so the panel's edge doesn't cut it off.
const rowStyles =
  "flex h-11 w-full items-center justify-between gap-2 rounded-lg px-3 text-left " +
  "text-sm text-foreground hover:bg-muted focus-visible:-outline-offset-2";
// The chosen row: semibold, with a dark green tick on the right.
const chosenRowStyles = `${rowStyles} font-semibold`;
const tickStyles = "size-4 shrink-0 text-primary";

export function LocationSelector({
  defaultLocation = allOfGhana,
  onLocationChange,
  className,
}: LocationSelectorProps) {
  const id = useId();
  const triggerId = `${id}-trigger`;
  const panelId = `${id}-panel`;
  // Links the panel's position to the button (CSS anchor positioning).
  const anchorName = `--location-${id}`;

  const panelRef = useRef<HTMLDivElement>(null);

  const [location, setLocation] = useState(defaultLocation);

  // Mirrors the popover's real state, for aria-expanded and the chevron.
  // Updated only by the popover's own toggle event, so it can't drift.
  const [isOpen, setIsOpen] = useState(false);

  function closePanel() {
    const panel = panelRef.current;
    if (panel !== null && panel.matches(":popover-open")) {
      // hidePopover also returns focus to the button.
      panel.hidePopover();
    }
  }

  // When the panel opens, focus moves to the chosen row (LCS5).
  function handleToggle(event: ToggleEvent<HTMLDivElement>) {
    const opened = event.newState === "open";
    setIsOpen(opened);
    if (opened) {
      const chosenRow = panelRef.current?.querySelector<HTMLButtonElement>(
        '[aria-current="true"]',
      );
      chosenRow?.focus();
    }
  }

  function chooseLocation(next: string) {
    setLocation(next);
    onLocationChange?.(next);
    closePanel();
  }

  // Leaving the panel with Tab (or by focusing anything else) closes it,
  // the same way the Dropdown does.
  function handlePanelBlur(event: FocusEvent<HTMLDivElement>) {
    const panel = panelRef.current;
    const nextFocused = event.relatedTarget;

    // Nothing new has focus (e.g. a click on empty page, or Safari, which
    // doesn't focus buttons on click). A click outside is already handled by
    // the popover.
    if (panel === null || nextFocused === null) {
      return;
    }
    // Focus moved to another row: stay open.
    if (nextFocused instanceof Node && panel.contains(nextFocused)) {
      return;
    }
    // Focus moved to the button: its own click opens or closes the panel.
    // Closing here too would make that click open it again.
    if (nextFocused instanceof HTMLElement && nextFocused.id === triggerId) {
      return;
    }
    closePanel();
  }

  let chevronClasses = chevronStyles;
  if (isOpen) {
    chevronClasses = chevronOpenStyles;
  }

  return (
    <div className={["inline-block", className].filter(Boolean).join(" ")}>
      {/* Screen readers hear "Shopping in Accra, change location". The name
          starts with the words on screen, so voice control users can say
          what they see. */}
      <button
        type="button"
        id={triggerId}
        popoverTarget={panelId}
        aria-label={`Shopping in ${location}, change location`}
        aria-expanded={isOpen}
        aria-controls={panelId}
        style={{ anchorName }}
        className={triggerStyles}
      >
        <MapPin aria-hidden="true" className={pinStyles} />
        <span className={textStyles}>
          <span className={labelStyles}>Shopping in</span>
          <span className={locationStyles}>{location}</span>
        </span>
        <ChevronDown aria-hidden="true" className={chevronClasses} />
      </button>

      <div
        ref={panelRef}
        id={panelId}
        popover="auto"
        onToggle={handleToggle}
        onBlur={handlePanelBlur}
        style={{ positionAnchor: anchorName }}
        className={panelStyles}
      >
        {/* role="list" keeps the list a list for Safari's screen reader,
            which drops it when the bullets are removed. */}
        <ul role="list" aria-label="Locations">
          {marketplaceLocations.map((place) => {
            const isChosen = place === location;
            return (
              <li key={place}>
                <button
                  type="button"
                  aria-current={isChosen ? "true" : undefined}
                  onClick={() => chooseLocation(place)}
                  className={isChosen ? chosenRowStyles : rowStyles}
                >
                  {place}
                  {isChosen && <Check aria-hidden="true" className={tickStyles} />}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
