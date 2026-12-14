"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { CreatePlanForm } from "@/components/admin/CreatePlanForm";
import { EditPlanForm } from "@/components/admin/EditPlanForm";
import { PlanManagementCard } from "@/components/admin/PlanManagementCard";
import { Button } from "@/components/ui/Button";
import {
  formValuesToPlan,
  newPlanId,
  type ManagedPlan,
  type PlanFormValues,
} from "@/lib/admin";

// The Plans page's content: a "Create plan" button, a card for each plan
// (15.20), and the create and edit forms (15.26, 15.27).
//
// PRETEND (ADM6): new and changed plans only show on this page until it
// is reloaded. Nothing is sent anywhere.
//
// Client Component: it keeps the plans and which form is open.

type PlanManagementAssemblyProps = {
  initialPlans: ManagedPlan[];
};

// Which form is open, if any.
type OpenForm = "none" | "create" | "edit";

// ── Styles ───────────────────────────────────────────────────

// The button on the right above the cards; the message on the left.
const toolbarStyles =
  "flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between";

// The message after saving: 14px green, room kept so nothing moves.
const statusStyles = "min-h-5 text-sm font-medium text-success";

// One card per row on phones, two from 640px, three from 1280px.
const cardsGrid = "mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3";

export function PlanManagementAssembly({ initialPlans }: PlanManagementAssemblyProps) {
  const [plans, setPlans] = useState(initialPlans);
  const [openForm, setOpenForm] = useState<OpenForm>("none");
  // The plan the edit form shows. Kept after the form closes, so the
  // closing dialog can hand the keyboard back to its Edit button.
  const [editPlanId, setEditPlanId] = useState("");
  // A new number for each opening gives the form a fresh start.
  const [formSession, setFormSession] = useState(0);
  const [statusMessage, setStatusMessage] = useState("");

  function openCreate() {
    setFormSession(formSession + 1);
    setStatusMessage("");
    setOpenForm("create");
  }

  function openEdit(planId: string) {
    setFormSession(formSession + 1);
    setStatusMessage("");
    setEditPlanId(planId);
    setOpenForm("edit");
  }

  function closeForm() {
    setOpenForm("none");
  }

  function createPlan(values: PlanFormValues) {
    const id = newPlanId(values.name, plans.map((plan) => plan.id));
    const newPlan = formValuesToPlan(values, id);
    setPlans([...plans, newPlan]);
    setOpenForm("none");
    setStatusMessage(`${newPlan.name} plan created. (Sample only: nothing was saved.)`);
  }

  function savePlan(planId: string, values: PlanFormValues) {
    const changedPlan = formValuesToPlan(values, planId);
    setPlans(plans.map((plan) => (plan.id === planId ? changedPlan : plan)));
    setOpenForm("none");
    setStatusMessage(`${changedPlan.name} plan saved. (Sample only: nothing was saved.)`);
  }

  const editingPlan = plans.find((plan) => plan.id === editPlanId);
  const otherPlanNames = plans
    .filter((plan) => plan.id !== editPlanId)
    .map((plan) => plan.name);

  return (
    <div>
      <div className={toolbarStyles}>
        <p role="status" className={statusStyles}>
          {statusMessage}
        </p>
        <Button onClick={openCreate} className="gap-2">
          <Plus aria-hidden="true" className="size-4" />
          Create plan
        </Button>
      </div>

      <div className={cardsGrid}>
        {plans.map((plan) => (
          <PlanManagementCard key={plan.id} plan={plan} onEdit={() => openEdit(plan.id)} />
        ))}
      </div>

      <CreatePlanForm
        key={`create-${formSession}`}
        open={openForm === "create"}
        onClose={closeForm}
        existingPlanNames={plans.map((plan) => plan.name)}
        onCreate={createPlan}
      />

      {editingPlan !== undefined && (
        <EditPlanForm
          key={`edit-${formSession}`}
          open={openForm === "edit"}
          onClose={closeForm}
          plan={editingPlan}
          otherPlanNames={otherPlanNames}
          onSave={(values) => savePlan(editPlanId, values)}
        />
      )}
    </div>
  );
}
