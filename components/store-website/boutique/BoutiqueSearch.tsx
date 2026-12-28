import { Search } from "lucide-react";
import { storeSearchHref } from "@/lib/store-website";
import type { StorefrontStore } from "@/lib/types";

// The wide search box in a Boutique store's header. A plain form that opens
// the store's search page, so it works before the page's scripts have loaded.
//
// Server Component: no client state.

type BoutiqueSearchProps = {
  store: StorefrontStore;
  /** For layout only. */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

const formStyles =
  "flex h-11 w-full items-center rounded-md border border-foreground/30 bg-surface/60 " +
  "transition-colors duration-150 hover:border-foreground/60 " +
  "focus-within:border-store-action focus-within:bg-surface";
const buttonStyles =
  "grid size-11 shrink-0 place-items-center rounded-md text-foreground " +
  "transition-colors duration-150 hover:text-store-action";
// 16px on phones, so the browser doesn't zoom in on the box.
const inputStyles =
  "h-full min-w-0 flex-1 bg-transparent pr-3 text-base text-foreground focus-visible:outline-none " +
  "placeholder:text-muted-foreground lg:text-sm";

export function BoutiqueSearch({ store, className }: BoutiqueSearchProps) {
  const placeholder =
    store.category === "Fashion" ? "Search clothes, shoes and accessories" : "Search products";

  return (
    <form
      role="search"
      action={storeSearchHref(store)}
      className={[formStyles, className].filter(Boolean).join(" ")}
    >
      <button type="submit" aria-label="Submit search" className={buttonStyles}>
        <Search aria-hidden="true" strokeWidth={1.75} className="size-5" />
      </button>
      <input
        type="search"
        name="q"
        required
        aria-label={`Search ${store.name}`}
        placeholder={placeholder}
        className={inputStyles}
      />
    </form>
  );
}
