import { ChevronDown } from "lucide-react";
import type { StorePolicy, StorePolicyKey } from "@/lib/types";

// How a store delivers, takes returns and is paid, on its product pages
// (17.32). These are the store's own policies, written in the dashboard's
// "Policies" tab, so shoppers don't have to look for them in the footer.
//
// Each one opens and closes with the browser's own <details>. Delivery
// starts open, because it is what shoppers ask about first.
//
// Server Component: no state or JavaScript of its own.

type ProductPoliciesProps = {
  policies: StorePolicy[];
  /** For layout only (outer spacing). */
  className?: string;
};

// Shown in this order. Privacy stays in the footer: it isn't about the item.
const shownPolicies: StorePolicyKey[] = ["delivery", "returns", "payment"];

// ── Styles ───────────────────────────────────────────────────

// Lines above, between and under the policies.
const listStyles = "divide-y divide-foreground/15 border-y border-foreground/15";

const titleStyles =
  "flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-sm " +
  "text-[15px] font-semibold text-foreground [&::-webkit-details-marker]:hidden";
const chevronStyles =
  "size-5 shrink-0 text-muted-foreground transition-transform duration-200 " +
  "group-open:rotate-180 motion-reduce:transition-none";

const partsStyles = "flex flex-col gap-3.5 pr-9 pb-5 text-[15px] leading-6";
const partTitleStyles = "font-sans font-medium text-foreground";
const partTextStyles = "text-muted-foreground";

export function ProductPolicies({ policies, className }: ProductPoliciesProps) {
  const shown = shownPolicies
    .map((key) => policies.find((policy) => policy.key === key))
    .filter((policy) => policy !== undefined);

  if (shown.length === 0) {
    return null;
  }

  return (
    <div className={className}>
      <div className={listStyles}>
        {shown.map((policy) => (
          <details key={policy.key} open={policy.key === "delivery"} className="group">
            <summary className={titleStyles}>
              {policy.title}
              <ChevronDown aria-hidden="true" className={chevronStyles} />
            </summary>
            <div className={partsStyles}>
              {policy.sections.map((section) => (
                <div key={section.heading}>
                  <h3 className={partTitleStyles}>{section.heading}</h3>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph} className={partTextStyles}>
                      {paragraph}
                    </p>
                  ))}
                </div>
              ))}
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}
