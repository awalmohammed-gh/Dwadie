import { useId } from "react";
import { Check, Minus, Pencil } from "lucide-react";
import { Button } from "@/components/ui/Button";
import {
  managedPlanLimitText,
  managedPlanPriceText,
  type ManagedPlan,
} from "@/lib/admin";
import { planFeatures } from "@/lib/pricing";

// One subscription plan on the admin Plans page (15.20): its name, price,
// product limit, which features it includes, and an Edit button.
//
// No "use client" of its own: it is used inside PlanManagementAssembly,
// which opens the edit form.

type PlanManagementCardProps = {
  plan: ManagedPlan;
  /** Opens the edit form (15.27) for this plan. */
  onEdit: () => void;
};

// ── Styles ───────────────────────────────────────────────────

// White, light edge, 12px corners, 24px inside. A column, so the button
// sits at the bottom whatever the card's height.
const cardStyles = "flex flex-col rounded-xl border border-border bg-surface p-6";

// 18px plan name, then the price in 24px bold.
const nameStyles = "font-heading text-lg font-semibold text-foreground";
const priceStyles = "mt-2 font-heading text-2xl font-bold text-foreground tabular-nums";
const limitStyles = "mt-1 text-sm text-muted-foreground";

// The features: 14px, 10px apart, a light line above.
const featureList = "mt-5 flex flex-col gap-2.5 border-t border-border pt-5";
const featureRow = "flex items-start gap-2.5 text-sm";

// Included: a dark green tick and dark text. Not included: a grey dash
// and grey text (5.57:1).
const includedIcon = "mt-0.5 size-4 shrink-0 text-primary";
const missingIcon = "mt-0.5 size-4 shrink-0 text-muted-foreground";
const includedText = "text-foreground";
const missingText = "text-muted-foreground";

// The button at the bottom, 24px below the features.
const actionsStyles = "mt-auto pt-6";

export function PlanManagementCard({ plan, onEdit }: PlanManagementCardProps) {
  const headingId = useId();

  return (
    <article aria-labelledby={headingId} className={cardStyles}>
      <h3 id={headingId} className={nameStyles}>
        {plan.name}
      </h3>
      <p className={priceStyles}>{managedPlanPriceText(plan)}</p>
      <p className={limitStyles}>{managedPlanLimitText(plan)}</p>

      <ul className={featureList}>
        {planFeatures.map((feature) => {
          const included = plan.features[feature.key];
          return (
            <li key={feature.key} className={featureRow}>
              {included && <Check aria-hidden="true" className={includedIcon} />}
              {!included && <Minus aria-hidden="true" className={missingIcon} />}
              <span className={included ? includedText : missingText}>
                {feature.label}
                {/* The icons are hidden, so screen readers hear this instead. */}
                {!included && <span className="sr-only"> (not included)</span>}
              </span>
            </li>
          );
        })}
      </ul>

      <div className={actionsStyles}>
        <Button variant="outline" onClick={onEdit} className="w-full gap-2">
          <Pencil aria-hidden="true" className="size-4" />
          Edit plan<span className="sr-only">: {plan.name}</span>
        </Button>
      </div>
    </article>
  );
}
