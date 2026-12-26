import { useEffect } from "react";

// Asks before unsaved changes are lost (17.10): when a link is pressed,
// and when the tab is closed or reloaded. Website text takes a while to
// write, so losing it to a stray click matters.
//
// Next.js keeps the last few pages with their boxes as they were, but only
// a few, so the question is worth asking.
//
// The browser's Back button is not covered: a page cannot reliably stop it.
//
// For Client Components only.

const question = "You have changes you haven't saved. Leave this page without saving them?";

/** The link a click would follow in this tab, or null. */
function linkBeingFollowed(event: MouseEvent): HTMLAnchorElement | null {
  const opensElsewhere =
    event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
  if (opensElsewhere || !(event.target instanceof Element)) {
    return null;
  }
  const link = event.target.closest<HTMLAnchorElement>("a[href]");
  if (link === null || link.target === "_blank") {
    return null;
  }
  return link;
}

export function useUnsavedChangesWarning(hasChanges: boolean): void {
  useEffect(() => {
    if (!hasChanges) {
      return;
    }

    function handleClick(event: MouseEvent) {
      if (linkBeingFollowed(event) !== null && !window.confirm(question)) {
        event.preventDefault();
        event.stopPropagation();
      }
    }
    // The browser shows its own words here.
    function handleLeaving(event: BeforeUnloadEvent) {
      event.preventDefault();
    }

    // true: hear the click before the link itself does.
    window.addEventListener("click", handleClick, true);
    window.addEventListener("beforeunload", handleLeaving);
    return () => {
      window.removeEventListener("click", handleClick, true);
      window.removeEventListener("beforeunload", handleLeaving);
    };
  }, [hasChanges]);
}
