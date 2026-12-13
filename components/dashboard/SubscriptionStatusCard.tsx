import { useId } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { UsageProgressBar } from "@/components/dashboard/UsageProgressBar";
import { Badge } from "@/components/ui/Badge";
import { dashboardAccountLinks, sampleSubscription } from "@/lib/dashboard";

// "Subscription" on the overview (7.23): the vendor's plan, whether it's
// active, when it renews, and how many products it still allows.
// Server Component: no state.
//
// Built from the approved Badge and UsageProgressBar (7.22).

// ── Styles ───────────────────────────────────────────────────

// The same white card as the others.
const cardStyles = "rounded-xl border border-border bg-surface p-5";

const titleStyles = "font-heading text-base font-semibold text-foreground";

// Plan name and badge on one line.
const planRow = "mt-3 flex flex-wrap items-center gap-2";
const planNameStyles = "text-lg font-semibold text-foreground";

// 13px grey renewal date.
const renewalStyles = "mt-1 text-[0.8125rem] text-muted-foreground";

// 20px above the usage bar.
const usageSpacing = "mt-5";

// A text link with an arrow, 44px tall for touch, underlined on hover.
const manageLinkStyles =
  "mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primary " +
  "underline-offset-4 hover:underline";

export function SubscriptionStatusCard() {
  // A unique id, so the heading can name the section even if the card
  // appears twice on one page (as on the components page).
  const headingId = useId();

  const plan = sampleSubscription;

  return (
    <section aria-labelledby={headingId} className={cardStyles}>
      <h2 id={headingId} className={titleStyles}>
        Subscription
      </h2>

      <div className={planRow}>
        <p className={planNameStyles}>{plan.planName} plan</p>
        <Badge variant="success">{plan.status}</Badge>
      </div>

      <p className={renewalStyles}>
        Renews on <time dateTime={plan.renewsOn}>{plan.renewsOnLabel}</time>
      </p>

      <div className={usageSpacing}>
        <UsageProgressBar
          label="Products"
          used={plan.productsUsed}
          limit={plan.productLimit}
          unit="products"
        />
      </div>

      <Link href={dashboardAccountLinks.subscription} className={manageLinkStyles}>
        Manage subscription
        <ArrowRight aria-hidden="true" className="size-4" />
      </Link>
    </section>
  );
}
