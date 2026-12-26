"use client";

import { useId, useState, type FormEvent } from "react";
import { PlanDurationField } from "@/components/admin/PlanDurationField";
import { PlanFeatureToggle } from "@/components/admin/PlanFeatureToggle";
import { PlanLimitField } from "@/components/admin/PlanLimitField";
import { PlanNameField } from "@/components/admin/PlanNameField";
import { PlanPriceField } from "@/components/admin/PlanPriceField";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { hasNoErrors } from "@/lib/auth-validation";
import { focusFirstFieldWithError } from "@/lib/form-focus";
import {
  checkPlanForm,
  type PlanFormValues,
} from "@/lib/admin";
import { planFeatures } from "@/lib/pricing";
import type { PlanFeatureKey } from "@/lib/types";

// The plan form in the approved Modal, shared by CreatePlanForm (15.26)
// and EditPlanForm (15.27): name (15.21), price (15.22), billing period
// (15.23), product limit (15.24) and the feature switches (15.25).
//
// Messages show only after the first try to save; a try with mistakes
// puts the keyboard in the first box to fix (VA3).
//
// Client Component: it keeps the values being typed. The page gives it a
// new key each time it opens, so it always starts from `initialValues`.

type PlanFormDialogProps = {
  open: boolean;
  /** Sets `open` to false. */
  onClose: () => void;
  title: string;
  description: string;
  /** The save button's words, e.g. "Create plan". */
  submitLabel: string;
  initialValues: PlanFormValues;
  /** The other plans' names, which this one mustn't reuse. */
  otherPlanNames: string[];
  /** Runs with the values once they pass every check. */
  onSubmit: (values: PlanFormValues) => void;
};

// ── Styles ───────────────────────────────────────────────────

// 20px between the fields.
const fieldsStyles = "flex flex-col gap-5";

// The feature switches in their own group, a light line above.
const featuresGroup = "border-t border-border pt-5";
const featuresLegend = "text-sm font-semibold text-foreground";

export function PlanFormDialog({
  open,
  onClose,
  title,
  description,
  submitLabel,
  initialValues,
  otherPlanNames,
  onSubmit,
}: PlanFormDialogProps) {
  const formId = useId();
  const [values, setValues] = useState(initialValues);
  const [hasTried, setHasTried] = useState(false);

  const errors = checkPlanForm(values, otherPlanNames);

  let shownErrors: Record<string, string | undefined> = {};
  if (hasTried) {
    shownErrors = errors;
  }

  function update<Field extends keyof PlanFormValues>(field: Field, value: PlanFormValues[Field]) {
    setValues((previous) => ({ ...previous, [field]: value }));
  }

  function updateFeature(key: PlanFeatureKey, included: boolean) {
    setValues((previous) => ({
      ...previous,
      features: { ...previous.features, [key]: included },
    }));
  }

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setHasTried(true);
    if (!hasNoErrors(errors)) {
      focusFirstFieldWithError(event.currentTarget, errors);
      return;
    }
    onSubmit(values);
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title}
      description={description}
      // A form: a stray click outside mustn't lose the typing.
      closeOnOverlayClick={false}
      maxWidth="480"
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          {/* Sends the form in the body, so Enter and this button do the same. */}
          <Button type="submit" form={formId}>
            {submitLabel}
          </Button>
        </>
      }
    >
      <form id={formId} onSubmit={save} noValidate className={fieldsStyles}>
        <PlanNameField
          value={values.name}
          onChange={(name) => update("name", name)}
          error={shownErrors.name}
        />
        <PlanPriceField
          value={values.price}
          onChange={(price) => update("price", price)}
          error={shownErrors.price}
        />
        <PlanDurationField value={values.period} onChange={(period) => update("period", period)} />
        <PlanLimitField
          value={values.productLimit}
          onChange={(limit) => update("productLimit", limit)}
          unlimited={values.unlimitedProducts}
          onUnlimitedChange={(unlimited) => update("unlimitedProducts", unlimited)}
          error={shownErrors.productLimit}
        />

        <fieldset className={featuresGroup}>
          <legend className={featuresLegend}>Features</legend>
          {planFeatures.map((feature) => (
            <PlanFeatureToggle
              key={feature.key}
              label={feature.label}
              description={feature.description}
              checked={values.features[feature.key]}
              onChange={(included) => updateFeature(feature.key, included)}
            />
          ))}
        </fieldset>
      </form>
    </Modal>
  );
}
