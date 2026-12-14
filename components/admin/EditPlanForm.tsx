import { PlanFormDialog } from "@/components/admin/PlanFormDialog";
import { planToFormValues, type ManagedPlan, type PlanFormValues } from "@/lib/admin";

// Changing an existing plan (15.27): the plan form filled in with the
// plan's current name, price, period, limit and features.
//
// PRETEND (ADM6): the change only shows on this page until it is
// reloaded, and doesn't change what businesses already pay.
//
// No "use client" of its own: PlanFormDialog runs in the browser, and the
// Plans page's Client Component gives this its functions.

type EditPlanFormProps = {
  open: boolean;
  onClose: () => void;
  plan: ManagedPlan;
  /** The other plans' names, which this one mustn't take. */
  otherPlanNames: string[];
  onSave: (values: PlanFormValues) => void;
};

export function EditPlanForm({ open, onClose, plan, otherPlanNames, onSave }: EditPlanFormProps) {
  return (
    <PlanFormDialog
      open={open}
      onClose={onClose}
      title={`Edit ${plan.name}`}
      description="Changes apply to new subscriptions. Sample only: nothing is saved."
      submitLabel="Save changes"
      initialValues={planToFormValues(plan)}
      otherPlanNames={otherPlanNames}
      onSubmit={onSave}
    />
  );
}
