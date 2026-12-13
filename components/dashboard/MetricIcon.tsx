import type { ReactElement } from "react";

// The small green icon tile on a statistics card (7.14).
// Server Component: no state. Purely decorative: the card's label says what
// the figure is, so the icon is hidden from screen readers.

type MetricIconProps = {
  /** A lucide outline icon, e.g. <Eye />. Drawn at 20px. */
  icon: ReactElement;
};

// 40px soft-green square with 8px corners and a dark green 20px icon (SM2).
const tileStyles =
  "inline-flex size-10 shrink-0 items-center justify-center rounded-lg " +
  "bg-primary-soft text-primary [&_svg]:size-5";

export function MetricIcon({ icon }: MetricIconProps) {
  return (
    <span aria-hidden="true" className={tileStyles}>
      {icon}
    </span>
  );
}
