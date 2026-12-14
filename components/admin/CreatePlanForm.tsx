import { PlanFormDialog } from "@/components/admin/PlanFormDialog";
import { emptyPlanFormValues, type PlanFormValues } from "@/lib/admin";

// Making a new subscription plan (15.26): the plan form with empty boxes,
// Monthly chosen and every feature off.
//
// PRETEND (ADM6): the new plan only appears on this page until it is
// reloaded.
//
// No "use client" of its own: PlanFormDialog runs in the browser, and the
// Plans page's Client Component gives this its functions.

type CreatePlanFormProps = {
  open: boolean;
  onClose: () => void;
  /** Every current plan's name, which the new plan mustn't reuse. */
  existingPlanNames: string[];
  onCreate: (values: PlanFormValues) => void;
};

export function CreatePlanForm({ open, onClose, existingPlanNames, onCreate }: CreatePlanFormProps) {
  return (
    <PlanFormDialog
      open={open}
      onClose={onClose}
      title="Create plan"
      description="Set its price, product limit and features."
      submitLabel="Create plan"
      initialValues={emptyPlanFormValues}
      otherPlanNames={existingPlanNames}
      onSubmit={onCreate}
    />
  );
}
