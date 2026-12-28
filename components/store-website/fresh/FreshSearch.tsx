import { Search } from "lucide-react";
import { storeSearchHref } from "@/lib/store-website";
import type { StorefrontStore } from "@/lib/types";

// The wide search box in a Fresh store's header (17.61). A plain form that
// opens the store's search page, so it works before the page's scripts have
// loaded.
//
// Server Component: no client state.

type FreshSearchProps = {
  store: StorefrontStore;
};

// ── Styles ───────────────────────────────────────────────────

const formStyles =
  "flex h-12 w-full items-center overflow-hidden rounded-lg border-2 border-store-primary bg-surface pl-4 " +
  "focus-within:shadow-[0_0_0_3px_var(--color-store-primary-soft)]";
// 16px on phones, so the browser doesn't zoom in on the box.
const inputStyles =
  "min-w-0 flex-1 text-ellipsis bg-transparent pr-3 text-base text-foreground " +
  "placeholder:text-muted-foreground focus-visible:outline-none lg:text-[15px]";
const buttonStyles =
  "inline-flex h-11 min-w-12 shrink-0 items-center justify-center gap-2 " +
  "bg-store-primary text-[15px] font-bold text-surface transition-colors duration-150 " +
  "hover:bg-store-primary-hover lg:px-5";

export function FreshSearch({ store }: FreshSearchProps) {
  return (
    <form role="search" action={storeSearchHref(store)} className={formStyles}>
      <input
        type="search"
        name="q"
        required
        aria-label={`Search ${store.name}`}
        placeholder="Search this shop"
        className={inputStyles}
      />
      <button type="submit" className={buttonStyles}>
        <Search aria-hidden="true" strokeWidth={2.25} className="size-5" />
        <span className="max-lg:sr-only">Search</span>
      </button>
    </form>
  );
}
