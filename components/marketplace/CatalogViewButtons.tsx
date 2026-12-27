// The three ways to see the products on /marketplace (17.44): small cards,
// large cards or a list. One is always chosen.

import type { ReactNode } from "react";
import { Grid2X2, LayoutGrid, List } from "lucide-react";
import type { CatalogLayout } from "@/lib/types";

const views: { layout: CatalogLayout; label: string; icon: ReactNode }[] = [
  { layout: "small", label: "Small cards", icon: <LayoutGrid /> },
  { layout: "large", label: "Large cards", icon: <Grid2X2 /> },
  { layout: "list", label: "List", icon: <List /> },
];

type CatalogViewButtonsProps = {
  layout: CatalogLayout;
  onLayoutChange: (layout: CatalogLayout) => void;
  className?: string;
};

const buttonStyles =
  "grid size-9 place-items-center rounded-lg border pointer-coarse:size-11 [&_svg]:size-4.5";
const chosenStyles = "border-forest/25 bg-primary-soft text-forest";
const otherStyles = "border-border bg-surface text-muted-foreground hover:border-forest hover:text-forest";

export function CatalogViewButtons({ layout, onLayoutChange, className = "" }: CatalogViewButtonsProps) {
  return (
    <div role="group" aria-label="How products show" className={`flex shrink-0 gap-1.5 ${className}`}>
      {views.map((view) => {
        const isChosen = view.layout === layout;
        return (
          <button
            key={view.layout}
            type="button"
            aria-label={view.label}
            title={view.label}
            aria-pressed={isChosen}
            onClick={() => onLayoutChange(view.layout)}
            className={`${buttonStyles} ${isChosen ? chosenStyles : otherStyles}`}
          >
            {view.icon}
          </button>
        );
      })}
    </div>
  );
}
