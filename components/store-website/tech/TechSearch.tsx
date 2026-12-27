import { Search } from "lucide-react";
import { storeSearchHref } from "@/lib/store-website";
import type { StorefrontStore } from "@/lib/types";

// The search box in a Tech store's header (17.34). It is a plain form that
// opens the store's search page, so it works before the page's scripts have
// loaded.
//
// Server Component: no client state.

type TechSearchProps = {
  store: StorefrontStore;
  /** For layout only. */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

const formStyles =
  "flex h-11 w-full items-center rounded-control border border-input bg-surface " +
  "focus-within:border-store-action lg:h-12";
const inputStyles =
  "h-full min-w-0 flex-1 rounded-control bg-transparent px-2.5 text-base text-foreground " +
  "placeholder:text-muted-foreground lg:text-[15px]";
const buttonStyles =
  "mr-1 inline-flex h-9 shrink-0 items-center rounded-[6px] bg-store-action px-4 text-sm " +
  "font-semibold text-surface transition-colors duration-150 hover:bg-store-action-hover " +
  "lg:h-10 lg:px-6";

export function TechSearch({ store, className }: TechSearchProps) {
  return (
    <form
      role="search"
      action={storeSearchHref(store)}
      className={[formStyles, className].filter(Boolean).join(" ")}
    >
      <Search aria-hidden="true" className="ml-3.5 size-5 shrink-0 text-muted-foreground" />
      <input
        type="search"
        name="q"
        required
        aria-label={`Search ${store.name}`}
        placeholder="Search products"
        className={inputStyles}
      />
      <button type="submit" className={buttonStyles}>
        Search
      </button>
    </form>
  );
}
