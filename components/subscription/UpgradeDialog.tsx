"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { TriangleAlert } from "lucide-react";
import { useDashboardHref } from "@/components/dashboard/VendorDashboardProvider";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { formatCedis } from "@/lib/format-price";
import {
  billingPeriodLabel,
  formatLongDate,
  hasTooManyProducts,
  isFreePlan,
  planActionLabel,
  planPrice,
  priceText,
  type BillingPeriod,
  type PlanChange,
  type SubscriptionPlan,
} from "@/lib/subscription";

// Confirming a plan change (13.10), in the approved Modal (2.13).
//
// First the details: the plan, the billing period, the price, when it
// starts and renews, and what is paid today, with "Cancel" and the
// confirm button. A plan with fewer products than the store has can't be
// chosen yet: a warning says how many to archive, and the confirm button
// is off.
//
// Confirming is pretend (SUB4): nothing is charged. The dialog then says
// the new plan is active, with the payment's reference, and "Done".
//
// Client Component: it moves the keyboard to "Done" when that appears.

type UpgradeDialogProps = {
  open: boolean;
  onClose: () => void;
  /** The plan chosen. */
  plan: SubscriptionPlan;
  /** The billing period chosen. */
  period: BillingPeriod;
  /** What choosing it does: upgrade, downgrade or switch period. */
  change: PlanChange;
  /** When the new plan would start, as YYYY-MM-DD. */
  startsOn: string;
  /** When it would renew, as YYYY-MM-DD. */
  renewsOn: string;
  /** How many products the store has, to check against the plan. */
  productsUsed: number;
  /** Set once confirmed: the payment's reference, or "" for none (a free
      plan). undefined while still deciding. */
  confirmedReference: string | undefined;
  onConfirm: () => void;
};

// ── Styles ───────────────────────────────────────────────────

// The details as label and value rows, 14px, 10px apart, between light
// lines.
const summaryStyles = "divide-y divide-border border-y border-border text-sm";
const summaryRow = "flex items-baseline justify-between gap-4 py-2.5";
const summaryLabel = "text-muted-foreground";
const summaryValue = "text-right font-medium text-foreground";

// "Pay today" stands out: 16px bold.
const totalRow = "flex items-baseline justify-between gap-4 pt-3 text-base font-bold text-foreground";

// The warning when the store has too many products: pale amber box, dark
// amber words (7.09 to 1), 16px above.
const warningStyles =
  "mt-4 flex gap-2.5 rounded-lg bg-warning-soft p-3 text-sm text-warning-strong";
const warningIconStyles = "mt-0.5 size-4 shrink-0";
const warningLinkStyles = "font-semibold underline underline-offset-2";

// The note about payments: 13px grey, 16px above.
const noteStyles = "mt-4 text-[13px] text-muted-foreground";

// The confirmation: 15px, the reference in a monospaced font.
const doneTextStyles = "text-[15px] text-foreground";
const referenceStyles = "mt-3 text-sm text-muted-foreground";
const referenceCodeStyles = "font-mono text-foreground";

/** The confirm button's words. */
function confirmLabel(change: PlanChange): string {
  if (change === "upgrade") {
    return "Confirm upgrade";
  }
  return "Confirm change";
}

export function UpgradeDialog({
  open,
  onClose,
  plan,
  period,
  change,
  startsOn,
  renewsOn,
  productsUsed,
  confirmedReference,
  onConfirm,
}: UpgradeDialogProps) {
  const dashboardHref = useDashboardHref();
  const isConfirmed = confirmedReference !== undefined;
  const isFree = isFreePlan(plan);
  const isBlocked = hasTooManyProducts(plan, productsUsed);

  // The confirm button disappears when "Done" appears, so the keyboard
  // moves to "Done" rather than being lost.
  const doneRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (isConfirmed) {
      doneRef.current?.focus();
    }
  }, [isConfirmed]);

  // ── After confirming ───────────────────────────────────────
  if (isConfirmed) {
    let message = `Your ${plan.name} plan is active from ${formatLongDate(startsOn)}.`;
    if (!isFree) {
      message = `Your ${plan.name} plan is active from ${formatLongDate(startsOn)}, billed ${billingPeriodLabel(period).toLowerCase()}. It renews on ${formatLongDate(renewsOn)}.`;
    }

    return (
      <Modal
        open={open}
        onClose={onClose}
        title={`You're on ${plan.name}`}
        footer={
          <Button ref={doneRef} onClick={onClose}>
            Done
          </Button>
        }
      >
        <p className={doneTextStyles}>{message}</p>
        {confirmedReference !== "" && (
          <p className={referenceStyles}>
            Payment reference: <span className={referenceCodeStyles}>{confirmedReference}</span>
          </p>
        )}
      </Modal>
    );
  }

  // ── Before confirming ──────────────────────────────────────
  let payToday = formatCedis(planPrice(plan, period));
  if (isFree) {
    payToday = formatCedis(0);
  }
  const productsOver = plan.productLimit === null ? 0 : productsUsed - plan.productLimit;

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={planActionLabel(change, plan, period)}
      description="Check the details, then confirm."
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={onConfirm} disabled={isBlocked}>
            {confirmLabel(change)}
          </Button>
        </>
      }
    >
      <dl className={summaryStyles}>
        <div className={summaryRow}>
          <dt className={summaryLabel}>Plan</dt>
          <dd className={summaryValue}>{plan.name}</dd>
        </div>
        {!isFree && (
          <div className={summaryRow}>
            <dt className={summaryLabel}>Billing period</dt>
            <dd className={summaryValue}>{billingPeriodLabel(period)}</dd>
          </div>
        )}
        <div className={summaryRow}>
          <dt className={summaryLabel}>Price</dt>
          <dd className={summaryValue}>{priceText(plan, period)}</dd>
        </div>
        <div className={summaryRow}>
          <dt className={summaryLabel}>Starts on</dt>
          <dd className={summaryValue}>
            <time dateTime={startsOn}>{formatLongDate(startsOn)}</time>
          </dd>
        </div>
        {!isFree && (
          <div className={summaryRow}>
            <dt className={summaryLabel}>Renews on</dt>
            <dd className={summaryValue}>
              <time dateTime={renewsOn}>{formatLongDate(renewsOn)}</time>
            </dd>
          </div>
        )}
      </dl>
      <p className={totalRow}>
        <span>Pay today</span>
        <span>{payToday}</span>
      </p>

      {isBlocked && (
        <p className={warningStyles}>
          <TriangleAlert aria-hidden="true" className={warningIconStyles} />
          <span>
            Your store has {productsUsed} products and {plan.name} allows {plan.productLimit}.{" "}
            <Link href={dashboardHref("/products")} className={warningLinkStyles}>
              Archive {productsOver} products
            </Link>{" "}
            before switching.
          </span>
        </p>
      )}

      <p className={noteStyles}>
        Payments aren&apos;t connected yet, so nothing is charged. The change lasts until
        you reload the page.
      </p>
    </Modal>
  );
}
