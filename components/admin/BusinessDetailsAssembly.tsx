"use client";

import { useEffect, useRef, useState } from "react";
import { CircleAlert } from "lucide-react";
import { AdminBusinessActions } from "@/components/admin/AdminBusinessActions";
import { BusinessDetailsHeader } from "@/components/admin/BusinessDetailsHeader";
import { BusinessDetailsPanel } from "@/components/admin/BusinessDetailsPanel";
import { BusinessSubscriptionPanel } from "@/components/admin/BusinessSubscriptionPanel";
import { SuspendBusinessDialog } from "@/components/admin/SuspendBusinessDialog";
import type { AdminBusiness, AdminBusinessStatus } from "@/lib/admin";

// A business's admin page put together: the header (15.13) with the
// actions (15.16), a notice while it is suspended, its profile (15.14)
// and its subscription (15.15), and the suspend dialog (15.17).
//
// PRETEND (ADM6): suspending and restoring only change this page until
// it is reloaded. Nothing is sent anywhere, and nothing here checks who
// is allowed to do it: the server must, once it exists (ADM4).
//
// Client Component: it keeps the business's status.

type BusinessDetailsAssemblyProps = {
  business: AdminBusiness;
  /** The storefront's address as written, e.g. "dwadie.co/kente-corner". */
  storefrontAddress: string;
  /** Where the storefront opens, or undefined when there's no page yet. */
  storefrontHref?: string;
};

// ── Styles ───────────────────────────────────────────────────

// The suspension notice: pale red box with dark red words (5.30:1).
const suspendedNotice =
  "mt-6 flex gap-3 rounded-xl border border-error/30 bg-error-soft p-4 text-sm " +
  "leading-relaxed text-error-hover";
const noticeIcon = "mt-0.5 size-4.5 shrink-0";

// The message after an action: 14px green, room kept so nothing moves.
// No focus ring: the keyboard only rests on it after an action.
const statusStyles = "mt-4 min-h-5 text-sm font-medium text-success focus:outline-none";

// The two panels: stacked, then side by side from 1024px (3 to 2).
const panelsGrid =
  "mt-6 grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]";

export function BusinessDetailsAssembly({
  business,
  storefrontAddress,
  storefrontHref,
}: BusinessDetailsAssemblyProps) {
  const [status, setStatus] = useState<AdminBusinessStatus>(business.status);
  const [suspensionReason, setSuspensionReason] = useState(business.suspensionReason ?? "");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const statusRef = useRef<HTMLParagraphElement>(null);

  // The button just pressed disappears (Suspend becomes Restore, and back),
  // so once the dialog has closed the keyboard moves to the message.
  useEffect(() => {
    if (statusMessage !== "" && !dialogOpen) {
      statusRef.current?.focus();
    }
  }, [statusMessage, dialogOpen]);

  // An old message is cleared first, so closing the dialog with Cancel
  // leaves the keyboard on the Suspend button, not on that message.
  function openSuspendDialog() {
    setStatusMessage("");
    setDialogOpen(true);
  }

  function suspend(reason: string) {
    setStatus("suspended");
    setSuspensionReason(reason);
    setDialogOpen(false);
    setStatusMessage(`${business.name} is suspended. (Sample only: nothing was saved.)`);
  }

  function restore() {
    setStatus("active");
    setSuspensionReason("");
    setStatusMessage(`${business.name} is active again. (Sample only: nothing was saved.)`);
  }

  return (
    <div>
      <BusinessDetailsHeader
        name={business.name}
        category={business.category}
        location={business.location}
        status={status}
        storefrontAddress={storefrontAddress}
        storefrontHref={storefrontHref}
        actions={
          <AdminBusinessActions
            status={status}
            businessName={business.name}
            storefrontHref={storefrontHref}
            onSuspend={openSuspendDialog}
            onRestore={restore}
          />
        }
      />

      <p ref={statusRef} tabIndex={-1} role="status" className={statusStyles}>
        {statusMessage}
      </p>

      {status === "suspended" && (
        <div className={suspendedNotice}>
          <CircleAlert aria-hidden="true" className={noticeIcon} />
          <p>
            <strong className="font-semibold">This business is suspended.</strong>{" "}
            Reason: {suspensionReason}
          </p>
        </div>
      )}

      <div className={panelsGrid}>
        <BusinessDetailsPanel business={business} />
        <BusinessSubscriptionPanel
          subscription={business.subscription}
          productCount={business.productCount}
        />
      </div>

      <SuspendBusinessDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        businessName={business.name}
        onConfirm={suspend}
      />
    </div>
  );
}
