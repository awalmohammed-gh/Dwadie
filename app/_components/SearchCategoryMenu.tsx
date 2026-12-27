import { ChevronDown } from "lucide-react";
import { marketplaceCategories } from "@/lib/marketplace";
import type { HomeCategoryId } from "@/lib/types";

// "All Categories" at the start of the search bar in the marketplace header
// (17.42), from 768px. The phone's own list of choices opens on tablets.

type SearchCategoryMenuProps = {
  value: HomeCategoryId;
  onChange: (category: HomeCategoryId) => void;
  /** The name it is sent under in a plain form. */
  name?: string;
};

const wrapperStyles = "relative hidden shrink-0 border-r border-border md:block";

// The browser's own arrow is hidden (appearance-none) for the one below. The
// bar around it shows the focus outline.
const menuStyles =
  "h-11 cursor-pointer appearance-none rounded-l-lg bg-surface pr-9 pl-4 " +
  "text-sm font-semibold text-foreground hover:bg-cream focus-visible:outline-none";

const arrowStyles = "pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2";

export function SearchCategoryMenu({ value, onChange, name }: SearchCategoryMenuProps) {
  return (
    <div className={wrapperStyles}>
      <select
        name={name}
        value={value}
        aria-label="Category to search in"
        onChange={(event) => {
          const chosen = marketplaceCategories.find((category) => category === event.target.value);
          onChange(chosen ?? "All");
        }}
        className={menuStyles}
      >
        {marketplaceCategories.map((category) => (
          <option key={category} value={category}>
            {category === "All" ? "All Categories" : category}
          </option>
        ))}
      </select>
      <ChevronDown aria-hidden="true" className={arrowStyles} />
    </div>
  );
}
