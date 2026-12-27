// The row of quick filters under "All Products" on /marketplace (17.44). Each
// is a button that switches one filter on or off. Below 1024px the
// row slides sideways when it is too long; above, it wraps instead.

import type { ReactNode } from "react";

export type QuickFilter = {
  label: string;
  icon?: ReactNode;
  isOn: boolean;
  onToggle: () => void;
};

// ── Styles ───────────────────────────────────────────────────

// py-1 and -my-1 leave room for the keyboard outline, which a row that
// scrolls would cut off.
const rowStyles =
  "-mx-4 -my-1 flex min-w-0 gap-2 overflow-x-auto px-4 py-1 [scrollbar-width:none] " +
  "sm:-ml-1 sm:mr-0 sm:px-1 lg:ml-0 lg:flex-wrap lg:overflow-visible lg:px-0";

const chipStyles =
  "inline-flex min-h-9 items-center gap-1.5 rounded-lg border px-3 text-[13px] font-semibold whitespace-nowrap " +
  "pointer-coarse:min-h-11 [&_svg]:size-4 [&_svg]:shrink-0";
const chipOffStyles = "border-border bg-surface text-foreground hover:border-forest";
const chipOnStyles = "border-forest bg-forest text-surface hover:bg-primary-hover";

export function CatalogQuickFilters({ filters }: { filters: QuickFilter[] }) {
  return (
    <ul role="list" aria-label="Quick filters" className={rowStyles}>
      {filters.map(({ label, icon, isOn, onToggle }) => (
        <li key={label} className="shrink-0">
          <button
            type="button"
            aria-pressed={isOn}
            onClick={onToggle}
            className={`${chipStyles} ${isOn ? chipOnStyles : chipOffStyles}`}
          >
            {icon}
            {label}
          </button>
        </li>
      ))}
    </ul>
  );
}
