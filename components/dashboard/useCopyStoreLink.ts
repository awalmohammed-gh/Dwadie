import { useEffect, useRef, useState } from "react";
import { sampleBusiness } from "@/lib/dashboard";

// Copies the vendor's store link, for the status bar's "Copy link" and the
// quick action "Share store link".
//
// The link is the store's page on the address this site is open at, so it
// always leads to a real page: on a test address today, and on Dwadie's own
// domain once the site is there.
//
// A React hook, used by Client Components.

/** What the button shows:
      ready   nothing has been copied yet
      copied  once the browser says the copy worked
      failed  when the browser has no clipboard or refuses (some browsers
              only allow it on https pages or after asking) */
export type CopyState = "ready" | "copied" | "failed";

// How long the result shows before going back to "ready".
const copyMessageMs = 1800;

/** What screen readers hear for each state. Nothing while it's "ready". */
const announcements: Record<CopyState, string> = {
  ready: "",
  copied: "Store link copied",
  failed: "Couldn't copy the store link",
};

/** `storeUrl` is the store's address on this site, e.g. "/amasfashion". */
export function useCopyStoreLink(storeUrl = sampleBusiness.storeUrl) {
  const [copyState, setCopyState] = useState<CopyState>("ready");
  const timerRef = useRef<number | null>(null);

  function stopTimer() {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
  }

  // Leaving the page while a result shows stops its timer.
  useEffect(() => stopTimer, []);

  function showResult(result: CopyState) {
    stopTimer();
    setCopyState(result);
    timerRef.current = window.setTimeout(() => setCopyState("ready"), copyMessageMs);
  }

  // The result shows only once the browser has answered, so "Copied" is
  // never a guess. Answers whether it was copied.
  async function copyStoreLink(): Promise<boolean> {
    try {
      const link = new URL(storeUrl, window.location.origin);
      await navigator.clipboard.writeText(link.href);
      showResult("copied");
      return true;
    } catch {
      showResult("failed");
      return false;
    }
  }

  return { copyState, announcement: announcements[copyState], copyStoreLink };
}
