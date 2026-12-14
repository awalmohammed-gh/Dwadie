import type { ReactElement } from "react";

type MetricIconProps = {
  /** A lucide outline icon, e.g. <Eye />. */
  icon: ReactElement;
};

export function MetricIcon({ icon }: MetricIconProps) {
  return (
    <span
      aria-hidden="true"
      className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#edf4ef] text-primary [&_svg]:size-4.5"
    >
      {icon}
    </span>
  );
}
