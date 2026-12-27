import { Store } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { EmptyState } from "@/components/ui/EmptyState";

// Shown on the new store's pages when this browser has no new store (17.37),
// e.g. when the address is opened on another device.
//
// Server Component: no state.

export function NoNewStore() {
  return (
    <EmptyState
      icon={<Store />}
      title="No new store in this browser"
      description="Set up a store here first. It takes a few minutes."
      action={<ButtonLink href="/onboarding">Set up your store</ButtonLink>}
    />
  );
}
