import { useEffect, useState } from "react";

// The search box text for an admin table whose search, filters and page
// live in the page's address (ADM7, ADT2).
//
// The typed text is kept here, so typing is never slowed down or undone
// while the address catches up. It starts from the address's "q", and
// takes it again when the browser's Back or Forward buttons change the
// address.
//
// For Client Components only: it uses React state.

/** The "q" in the current address, or "" if there is none. */
function queryInAddress(): string {
  return new URLSearchParams(window.location.search).get("q") ?? "";
}

export function useAddressSearch(queryFromAddress: string) {
  const [searchText, setSearchText] = useState(queryFromAddress);

  useEffect(() => {
    function takeQueryFromAddress() {
      setSearchText(queryInAddress());
    }
    window.addEventListener("popstate", takeQueryFromAddress);
    return () => window.removeEventListener("popstate", takeQueryFromAddress);
  }, []);

  return { searchText, setSearchText };
}

/** Writes a new address without loading a page or adding a Back step,
    so each letter typed doesn't become its own history entry. Next.js
    tells useSearchParams about the change. */
export function replaceAddress(href: string) {
  window.history.replaceState(null, "", href);
}
