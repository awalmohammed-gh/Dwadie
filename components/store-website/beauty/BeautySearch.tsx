import { Search } from "lucide-react";
import { storeSearchHref } from "@/lib/store-website";
import type { StorefrontStore } from "@/lib/types";

// The search box in a Beauty store's header (17.35). A plain form that opens
// the store's search page, so it works before the page's scripts have loaded.
//
// Server Component: no client state.

type BeautySearchProps = {
  store: StorefrontStore;
  /** For layout only. */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

const formStyles =
  "flex h-12 w-full items-center rounded-control border border-store-primary/25 bg-surface " +
  "transition-colors duration-150 hover:border-store-primary/50 focus-within:border-store-primary";
const inputStyles =
  "h-full min-w-0 flex-1 rounded-control bg-transparent px-3 text-base text-foreground " +
  "placeholder:text-muted-foreground lg:text-[15px]";
const buttonStyles =
  "mr-1 inline-flex h-10 shrink-0 items-center rounded-[7px] bg-store-primary px-4 text-sm " +
  "font-semibold text-surface transition-colors duration-150 hover:bg-store-primary-hover lg:px-6";

export function BeautySearch({ store, className }: BeautySearchProps) {
  return (
    <form
      role="search"
      action={storeSearchHref(store)}
      className={[formStyles, className].filter(Boolean).join(" ")}
    >
      <Search
        aria-hidden="true"
        strokeWidth={1.75}
        className="ml-4 size-5 shrink-0 text-store-primary"
      />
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
