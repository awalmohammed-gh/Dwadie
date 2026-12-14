"use client";

import { useState } from "react";
import { Check, Copy, ExternalLink, Link2 } from "lucide-react";
import { sampleBusiness } from "@/lib/dashboard";

export function StorefrontStatusBar() {
  const [copied, setCopied] = useState(false);

  function handleCopy() {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard
        .writeText(`https://${sampleBusiness.storeDisplayLink}`)
        .catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-surface px-4 py-2.5 sm:px-5">
      <div className="flex min-w-0 flex-wrap items-center gap-x-4 gap-y-1.5">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="size-2.5 shrink-0 rounded-full bg-[#6ba32d]"
          />
          <span className="text-[13.5px] font-semibold text-foreground">
            Your storefront is live
          </span>
        </div>

        <span
          aria-hidden="true"
          className="hidden h-5 w-px bg-border sm:inline-block"
        />

        <div className="flex min-w-0 items-center gap-2 text-[13.5px] text-foreground/80">
          <Link2
            aria-hidden="true"
            className="size-4 shrink-0 -rotate-45 text-primary/85"
          />
          <span className="truncate">{sampleBusiness.storeDisplayLink}</span>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex h-8.5 items-center justify-center gap-1.5 rounded-lg border border-border bg-surface px-3 text-xs font-medium text-foreground transition-colors hover:bg-muted"
        >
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

        <a
          href={sampleBusiness.storeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-8.5 items-center justify-center gap-1.5 rounded-lg bg-primary px-3.5 text-xs font-semibold text-surface transition-colors hover:bg-primary-hover"
        >
          <ExternalLink aria-hidden="true" className="size-3.5" />
          View store
        </a>
      </div>
    </div>
  );
}
