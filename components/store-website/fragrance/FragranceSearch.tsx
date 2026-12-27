import { Search } from "lucide-react";
import { storeSearchHref } from "@/lib/store-website";
import type { StorefrontStore } from "@/lib/types";

// The wide, round search box on a Fragrance store's dark header. A plain form
// that opens the store's search page, so it works before the page's scripts
// have loaded.
//
// Server Component: no client state.

type FragranceSearchProps = {
  store: StorefrontStore;
  placeholder: string;
  /** For layout only. */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

const formStyles =
  "flex h-12 w-full items-center rounded-full bg-surface text-foreground " +
  "focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-surface";
const inputStyles =
  "h-full min-w-0 flex-1 rounded-full bg-transparent pr-2 pl-5 text-base focus-visible:outline-none " +
  "placeholder:text-muted-foreground lg:pl-6 lg:text-[15px]";
const buttonStyles =
  "mr-1 grid size-10 shrink-0 place-items-center rounded-full text-store-primary " +
  "transition-colors duration-150 hover:bg-store-band focus-visible:outline-store-primary";

export function FragranceSearch({ store, placeholder, className }: FragranceSearchProps) {
  return (
    <form
      role="search"
      action={storeSearchHref(store)}
      className={[formStyles, className].filter(Boolean).join(" ")}
    >
      <input
        type="search"
        name="q"
        required
        aria-label={`Search ${store.name}`}
        placeholder={placeholder}
        className={inputStyles}
      />
      <button type="submit" aria-label="Search" className={buttonStyles}>
        <Search aria-hidden="true" strokeWidth={1.75} className="size-5" />
      </button>
    </form>
  );
}
