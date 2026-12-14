"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, Link2 } from "lucide-react";

// The share card's link pill (3.40, TST4). Shows the store link; clicking
// copies the full address. Client Component, because it uses the clipboard
// and remembers what happened. Everything else in the share card is server
// code.
//
// What it shows on the right:
//   before copying   → a copy icon and "Copy"
//   after it worked  → a tick and "Copied" (green)
//   after it failed  → "Couldn't copy", so the visitor copies it by hand
// After 2 seconds it goes back to "Copy".
//
// Screen readers: the button's name is the link plus "Copy". A hidden status
// area, always on the page, says "Link copied" or "Couldn't copy the link"
// (screen readers only announce a status area that was there before its text
// changed).

type CopyLinkButtonProps = {
  /** The short link shown in the pill, e.g. "dwadie.co/amasfashion". */
  link: string;
  /** The full address put on the clipboard, e.g. "https://dwadie.co/amasfashion". */
  url: string;
  /** For layout only (margins), from the share card. */
  className?: string;
};

type CopyResult = "none" | "copied" | "failed";

// How long "Copied" or "Couldn't copy" stays before going back to "Copy".
const resultShownForMs = 2000;

// ── Styles ───────────────────────────────────────────────────

// The pill: full width, cream with a thin border, darker cream on hover.
// At least 44px tall, the project's size for things you tap.
const buttonStyles =
  "flex min-h-11 w-full items-center justify-between gap-2 rounded-lg border border-border " +
  "bg-background px-3 py-2 text-left text-xs font-medium text-foreground/85 " +
  "transition-colors hover:bg-muted sm:text-[13px]";

// Left: the link icon and the link, cut short with "…" if it doesn't fit.
const linkPartStyles = "flex min-w-0 items-center gap-2";
const linkIconStyles = "size-3.5 shrink-0 text-muted-foreground";
const linkTextStyles = "truncate";

// Right: what the button does or did. Never shrinks or wraps.
const resultBaseStyles = "inline-flex shrink-0 items-center gap-0.5 text-[11px] font-semibold";
const copyStyles = `${resultBaseStyles} text-muted-foreground`;
const copiedStyles = `${resultBaseStyles} text-success-strong`;
const failedStyles = `${resultBaseStyles} text-foreground`;
const resultIconStyles = "size-3";

export function CopyLinkButton({ link, url, className }: CopyLinkButtonProps) {
  const [result, setResult] = useState<CopyResult>("none");

  // The timer that sets the button back to "Copy". Kept so a second click
  // can restart it, and so it stops if the visitor leaves the page.
  const resetTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimer.current !== null) {
        window.clearTimeout(resetTimer.current);
      }
    };
  }, []);

  async function handleClick() {
    // writeText fails if the browser blocks the clipboard, and throws if the
    // browser has no clipboard at all; both end up in catch.
    try {
      await navigator.clipboard.writeText(url);
      setResult("copied");
    } catch {
      setResult("failed");
    }

    if (resetTimer.current !== null) {
      window.clearTimeout(resetTimer.current);
    }
    resetTimer.current = window.setTimeout(() => {
      setResult("none");
    }, resultShownForMs);
  }

  const buttonClasses = [buttonStyles, className].filter(Boolean).join(" ");

  // The right side of the pill, and what the status area says.
  let resultPart = (
    <span className={copyStyles}>
      <Copy aria-hidden="true" className={resultIconStyles} />
      Copy
    </span>
  );
  let announcement = "";
  if (result === "copied") {
    resultPart = (
      <span className={copiedStyles}>
        <Check aria-hidden="true" className={resultIconStyles} />
        Copied
      </span>
    );
    announcement = "Link copied";
  }
  if (result === "failed") {
    resultPart = <span className={failedStyles}>Couldn&apos;t copy</span>;
    announcement = "Couldn't copy the link";
  }

  return (
    <>
      <button type="button" onClick={handleClick} className={buttonClasses}>
        <span className={linkPartStyles}>
          <Link2 aria-hidden="true" className={linkIconStyles} />
          <span className={linkTextStyles}>{link}</span>
        </span>
        {resultPart}
      </button>
      <span role="status" className="sr-only">
        {announcement}
      </span>
    </>
  );
}
