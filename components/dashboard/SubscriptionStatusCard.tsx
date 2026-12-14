import { useId } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { UsageProgressBar } from "@/components/dashboard/UsageProgressBar";
import { dashboardAccountLinks, sampleSubscription } from "@/lib/dashboard";

export function SubscriptionStatusCard() {
  const headingId = useId();
  const plan = sampleSubscription;

  return (
    <section
      aria-labelledby={headingId}
      className="rounded-xl border border-border bg-surface p-5"
    >
      <h2
        id={headingId}
        className="font-heading text-base font-bold text-foreground"
      >
        Subscription
      </h2>

      <div className="mt-2.5 flex flex-wrap items-center gap-2">
        <p className="font-heading text-[1.05rem] font-bold text-foreground">
          {plan.planName} plan
        </p>
        <span className="inline-flex items-center rounded-full bg-[#daf0c0] px-2.5 py-0.5 text-xs font-semibold text-[#235c14]">
          {plan.status}
        </span>
      </div>

      <p className="mt-1 text-xs text-muted-foreground">
        Renews on <time dateTime={plan.renewsOn}>{plan.renewsOnLabel}</time>
      </p>

      <div className="mt-4">
        <UsageProgressBar
          label="Products"
          used={plan.productsUsed}
          limit={plan.productLimit}
          unit="products"
        />
      </div>

      <Link
        href={dashboardAccountLinks.subscription}
        className="mt-4 inline-flex items-center gap-1.5 rounded-xs text-[13.5px] font-semibold text-primary underline-offset-4 hover:underline"
      >
        Manage subscription
        <ArrowRight aria-hidden="true" className="size-3.5" />
      </Link>
    </section>
  );
}
