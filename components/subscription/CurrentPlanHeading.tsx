import { Badge } from "@/components/ui/Badge";
import type { SubscriptionStatus } from "@/lib/subscription";

// The top of the current plan card (13.1): a small grey "Current plan"
// line, then the plan's name as a 24px heading with its status beside it
// in the approved Badge (2.9), e.g. "Growth plan  [Active]".
//
// Server Component: no state.

type CurrentPlanHeadingProps = {
  /** e.g. "Growth". */
  planName: string;
  status: SubscriptionStatus;
  /** Lets the card name itself after the heading. */
  headingId?: string;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// 13px grey, above the name.
const eyebrowStyles = "text-[13px] font-medium text-muted-foreground";

// The name and the badge on one line, 12px apart, wrapping on a narrow
// phone. 4px under the grey line.
const nameRow = "mt-1 flex flex-wrap items-center gap-x-3 gap-y-1";

// 24px bold in the heading font.
const nameStyles = "font-heading text-2xl font-bold text-foreground";

export function CurrentPlanHeading({
  planName,
  status,
  headingId,
  className,
}: CurrentPlanHeadingProps) {
  return (
    <div className={className}>
      <p className={eyebrowStyles}>Current plan</p>
      <div className={nameRow}>
        <h2 id={headingId} className={nameStyles}>
          {planName} plan
        </h2>
        {/* Green for Active: the only status there is for now (SUB4). */}
        <Badge variant="success">{status}</Badge>
      </div>
    </div>
  );
}
