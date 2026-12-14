import type { ReactNode } from "react";
import { Check } from "lucide-react";

// One thing a plan includes (13.7): a green check and a 14px label, the
// same as the pricing card's list (3.22). The check stays beside the first
// line when the label wraps.
//
// Server Component: no state. Used inside a list (<ul>).

type PlanFeatureItemProps = {
  children: ReactNode;
};

// The check and the words 10px apart, both at the top.
const itemStyles = "flex items-start gap-2.5 text-sm text-foreground";

// 20px green check that never squeezes. Decorative: the list says it all.
const checkStyles = "size-5 shrink-0 text-primary";

export function PlanFeatureItem({ children }: PlanFeatureItemProps) {
  return (
    <li className={itemStyles}>
      <Check aria-hidden="true" className={checkStyles} />
      {children}
    </li>
  );
}
