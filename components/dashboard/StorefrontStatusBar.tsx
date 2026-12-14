"use client";

// The slim bar at the top of the overview: a green dot with "Your storefront
// is live", the store address, and two buttons: "Copy link" and "View store".
//
// Client Component: it remembers for a moment that the link was copied, so
// the button can say "Copied".

import { useState } from "react";
import { Check, Copy, ExternalLink, Link2 } from "lucide-react";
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

// How long "Copied" shows before the button goes back to "Copy link".
const copiedMessageMs = 1800;

export function StorefrontStatusBar() {
  const [copied, setCopied] = useState(false);

  // Copies the full address, with "https://", to the clipboard.
  // NOTE: the button says "Copied" even when the browser has no clipboard or
  // refuses to copy; the error is ignored.
  function handleCopy() {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard
        .writeText(`https://${sampleBusiness.storeDisplayLink}`)
        .catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), copiedMessageMs);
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
          {copied ? (
            <>
              <Check aria-hidden="true" className="size-3.5 text-primary" />
              Copied
            </>
          ) : (
            <>
              <Copy aria-hidden="true" className="size-3.5 text-muted-foreground" />
              Copy link
            </>
          )}
        </button>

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
