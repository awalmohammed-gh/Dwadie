import { Switch } from "@/components/ui/Switch";

// One feature a plan can include (15.25), e.g. "Priority support": the
// approved Switch with the feature's name and a grey line explaining it.
// Used inside the plan form's Client Component.

type PlanFeatureToggleProps = {
  label: string;
  description: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
};

export function PlanFeatureToggle({
  label,
  description,
  checked,
  onChange,
}: PlanFeatureToggleProps) {
  return (
    <Switch
      label={label}
      description={description}
      checked={checked}
      onChange={(event) => onChange(event.target.checked)}
    />
  );
}
