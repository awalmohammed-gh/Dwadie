import { Search } from "lucide-react";
import { storeSearchHref } from "@/lib/store-website";
import type { StorefrontStore } from "@/lib/types";

// The wide search box in an Artisan store's header (17.59). A plain form that
// opens the store's search page, so it works before the page's scripts have
// loaded.
//
// Server Component: no client state.

type ArtisanSearchProps = {
  store: StorefrontStore;
};

// ── Styles ───────────────────────────────────────────────────

const formStyles =
  "flex h-12 w-full overflow-hidden rounded-lg border border-store-primary/45 bg-surface " +
  "transition-colors duration-150 hover:border-store-primary focus-within:border-store-primary " +
  "focus-within:shadow-[inset_0_0_0_1px_var(--color-store-primary)]";
// 16px on phones, so the browser doesn't zoom in on the box.
const inputStyles =
  "min-w-0 flex-1 text-ellipsis bg-transparent px-4 text-base text-foreground focus-visible:outline-none " +
  "placeholder:text-muted-foreground lg:text-[15px]";
const buttonStyles =
  "inline-flex min-w-12 shrink-0 items-center justify-center gap-2 bg-store-primary px-3.5 " +
  "text-[15px] font-semibold text-surface -outline-offset-4 transition-colors duration-150 " +
  "hover:bg-store-primary-hover focus-visible:outline-surface lg:px-6";

export function ArtisanSearch({ store }: ArtisanSearchProps) {
  return (
    <form role="search" action={storeSearchHref(store)} className={formStyles}>
      <input
        type="search"
        name="q"
        required
        aria-label={`Search ${store.name}`}
        placeholder="Search products or materials"
        className={inputStyles}
      />
      <button type="submit" className={buttonStyles}>
        <Search aria-hidden="true" className="size-5" />
        <span className="max-lg:sr-only">Search</span>
      </button>
    </form>
  );
}
