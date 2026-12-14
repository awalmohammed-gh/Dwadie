"use client";

// The slim bar at the top of the overview: a green dot with "Your storefront
// is live", the store address, and two buttons: "Copy link" and "View store".
//
// Client Component: it remembers for a moment whether copying worked, so
// the button can say "Copied" or "Couldn't copy", and screen readers hear
// the same result.

import { useState } from "react";
import { Check, CircleAlert, Copy, ExternalLink, Link2 } from "lucide-react";
import { sampleBusiness } from "@/lib/dashboard";

// ── Styles ───────────────────────────────────────────────────

// A white bar, 12px corners, 1px grey edge. Status and address on the left,
// buttons on the right; they wrap onto two lines on narrow screens.
const barStyles =
  "flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border " +
  "bg-surface px-4 py-2.5 sm:px-5";

// Left side: status and address, 16px apart, wrapping when space runs out.
const leftGroup = "flex min-w-0 flex-wrap items-center gap-x-4 gap-y-1.5";

const statusGroup = "flex items-center gap-2.5";

// A 10px bright green dot (#6BA32D).
const liveDotStyles = "size-2.5 shrink-0 rounded-full bg-[#6ba32d]";

const statusTextStyles = "text-[13.5px] font-semibold text-foreground";

// A 20px tall vertical line between status and address, from 640px only.
const dividerStyles = "hidden h-5 w-px bg-border sm:inline-block";

// The address: a tilted link icon and the text, which ends with "…" if long.
const addressGroup = "flex min-w-0 items-center gap-2 text-[13.5px] text-foreground/80";
const linkIconStyles = "size-4 shrink-0 -rotate-45 text-primary/85";
const addressTextStyles = "truncate";

// Right side: the two buttons, 8px apart.
const buttonGroup = "flex shrink-0 items-center gap-2";

// "Copy link": 34px tall, white with a grey border, grey on hover.
const copyButtonStyles =
  "inline-flex h-8.5 items-center justify-center gap-1.5 rounded-lg border border-border " +
  "bg-surface px-3 text-xs font-medium text-foreground transition-colors hover:bg-muted";

// "View store": 34px tall, solid dark green.
const viewStoreStyles =
  "inline-flex h-8.5 items-center justify-center gap-1.5 rounded-lg bg-primary px-3.5 " +
  "text-xs font-semibold text-surface transition-colors hover:bg-primary-hover";

// How long "Copied" or "Couldn't copy" shows before the button goes back to
// "Copy link".
const copyMessageMs = 1800;

// What the copy button shows:
//   ready  → "Copy link"
//   copied → "Copied", once the browser says the copy worked
//   failed → "Couldn't copy", when the browser has no clipboard or refuses
//            (some browsers only allow it on https pages or after asking)
type CopyState = "ready" | "copied" | "failed";

export function StorefrontStatusBar() {
  const [copyState, setCopyState] = useState<CopyState>("ready");

  // Shows a result on the button, then goes back to "Copy link".
  function showCopyResult(result: CopyState) {
    setCopyState(result);
    setTimeout(() => setCopyState("ready"), copyMessageMs);
  }

  // Copies the full address, with "https://", to the clipboard. The result
  // shows only once the browser has answered, so "Copied" is never a guess.
  function handleCopy() {
    if (typeof navigator === "undefined" || !navigator.clipboard) {
      showCopyResult("failed");
      return;
    }
    navigator.clipboard
      .writeText(`https://${sampleBusiness.storeDisplayLink}`)
      .then(() => showCopyResult("copied"))
      .catch(() => showCopyResult("failed"));
  }

  // The button's icon and words for each state, and what screen readers
  // hear when the result arrives. Nothing is announced while it's "ready".
  let copyButtonContent = (
    <>
      <Copy aria-hidden="true" className="size-3.5 text-muted-foreground" />
      Copy link
    </>
  );
  let announcement = "";
  if (copyState === "copied") {
    copyButtonContent = (
      <>
        <Check aria-hidden="true" className="size-3.5 text-primary" />
        Copied
      </>
    );
    announcement = "Store link copied";
  }
  if (copyState === "failed") {
    copyButtonContent = (
      <>
        <CircleAlert aria-hidden="true" className="size-3.5 text-error-hover" />
        Couldn&apos;t copy
      </>
    );
    announcement = "Couldn't copy the store link";
  }

  return (
    <div className={barStyles}>
      <div className={leftGroup}>
        <div className={statusGroup}>
          {/* The words say it's live, so the dot is decoration. */}
          <span aria-hidden="true" className={liveDotStyles} />
          <span className={statusTextStyles}>Your storefront is live</span>
        </div>

        <span aria-hidden="true" className={dividerStyles} />

        <div className={addressGroup}>
          <Link2 aria-hidden="true" className={linkIconStyles} />
          <span className={addressTextStyles}>{sampleBusiness.storeDisplayLink}</span>
        </div>
      </div>

      <div className={buttonGroup}>
        <button type="button" onClick={handleCopy} className={copyButtonStyles}>
          {copyButtonContent}
        </button>

        {/* Hidden status message. Screen readers read out new text that
            appears in a role="status" element without moving focus, so they
            hear the copy result. It stays on the page, empty, between copies:
            some screen readers miss a status element that appears together
            with its text. */}
        <span role="status" className="sr-only">
          {announcement}
        </span>

        {/* noopener: the store tab can't reach back into the dashboard tab. */}
        <a
          href={sampleBusiness.storeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={viewStoreStyles}
        >
          <ExternalLink aria-hidden="true" className="size-3.5" />
          View store
        </a>
      </div>
    </div>
  );
}
