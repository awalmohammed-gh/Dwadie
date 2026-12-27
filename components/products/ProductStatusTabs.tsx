import { productStatusLabels } from "@/lib/products";
import type { VendorProductStatus } from "@/lib/types";

// The statuses above the product list, each with its number of products
// (18.1). Pressing one shows only those products.

type StatusChoice = VendorProductStatus | "all";

type ProductStatusTabsProps = {
  value: StatusChoice;
  counts: Record<StatusChoice, number>;
  onChange: (status: StatusChoice) => void;
};

const choices: { value: StatusChoice; label: string }[] = [
  { value: "all", label: "All" },
  { value: "published", label: productStatusLabels.published },
  { value: "draft", label: "Drafts" },
  { value: "archived", label: productStatusLabels.archived },
];

// ── Styles ───────────────────────────────────────────────────

// On a very narrow phone the row slides sideways instead of wrapping.
const rowStyles = "flex overflow-x-auto border-b border-border px-1 sm:px-2";

// The line under the chosen one covers the row's own line.
const tabBase =
  "-mb-px inline-flex min-h-12 shrink-0 items-center gap-1.5 border-b-2 px-1.5 text-sm " +
  "font-semibold transition-colors duration-150 focus-visible:-outline-offset-2 sm:gap-2 sm:px-3";
const chosenTab = "border-primary text-foreground";
const otherTab = "border-transparent text-muted-foreground hover:text-foreground";

const countBase = "rounded-full px-1.5 py-0.5 text-xs tabular-nums sm:px-2";
const chosenCount = "bg-primary text-surface";
const otherCount = "bg-muted text-muted-foreground";

export function ProductStatusTabs({ value, counts, onChange }: ProductStatusTabsProps) {
  return (
    <div role="group" aria-label="Show products by status" className={rowStyles}>
      {choices.map((choice) => {
        const isChosen = choice.value === value;
        return (
          <button
            key={choice.value}
            type="button"
            aria-pressed={isChosen}
            onClick={() => onChange(choice.value)}
            className={`${tabBase} ${isChosen ? chosenTab : otherTab}`}
          >
            {choice.label}
            <span className={`${countBase} ${isChosen ? chosenCount : otherCount}`}>
              {counts[choice.value]}
            </span>
          </button>
        );
      })}
    </div>
  );
}
