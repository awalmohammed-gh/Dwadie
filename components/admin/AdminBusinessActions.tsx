import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ButtonLink } from "@/components/ui/ButtonLink";
import type { AdminBusinessStatus } from "@/lib/admin";

// What an administrator can do to a business (15.16): view its public
// storefront, and suspend it or restore it.
//
//   active or pending review → View storefront, Suspend business (red)
//   suspended                → View storefront, Restore business
//
// PRETEND ACTIONS (ADM6): suspending and restoring only change what this
// page shows until it is reloaded. A real version must ask the server,
// which must check that the person is an administrator.
//
// No "use client" of its own: it is used inside BusinessDetailsAssembly,
// which keeps the business's status.

type AdminBusinessActionsProps = {
  status: AdminBusinessStatus;
  businessName: string;
  /** The storefront's address, or undefined when there's no page yet. */
  storefrontHref?: string;
  /** Opens the suspend dialog (15.17). */
  onSuspend: () => void;
  /** Puts the business back to active. */
  onRestore: () => void;
};

// Stacked full width on phones; side by side from 640px, 12px apart.
const rowStyles = "flex flex-col gap-3 sm:flex-row sm:flex-wrap";

export function AdminBusinessActions({
  status,
  businessName,
  storefrontHref,
  onSuspend,
  onRestore,
}: AdminBusinessActionsProps) {
  return (
    <div className={rowStyles}>
      {storefrontHref !== undefined && (
        <ButtonLink
          href={storefrontHref}
          variant="outline"
          target="_blank"
          rel="noopener noreferrer"
          className="gap-2"
        >
          View storefront
          <ExternalLink aria-hidden="true" className="size-4" />
          <span className="sr-only">(opens in a new tab)</span>
        </ButtonLink>
      )}

      {status === "suspended" && (
        <Button onClick={onRestore}>
          Restore business<span className="sr-only">: {businessName}</span>
        </Button>
      )}
      {status !== "suspended" && (
        <Button variant="destructive" onClick={onSuspend}>
          Suspend business<span className="sr-only">: {businessName}</span>
        </Button>
      )}
    </div>
  );
}
