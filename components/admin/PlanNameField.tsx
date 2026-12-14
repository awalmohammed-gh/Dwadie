import { Input } from "@/components/ui/Input";
import { planNameMaxLength } from "@/lib/admin";

// The plan's name in the plan form (15.21): the approved 48px Input with
// its label above. name="name", so a failed save can put the keyboard in
// it. Used inside the plan form's Client Component.

type PlanNameFieldProps = {
  value: string;
  onChange: (value: string) => void;
  error?: string;
};

export function PlanNameField({ value, onChange, error }: PlanNameFieldProps) {
  return (
    <Input
      label="Plan name"
      name="name"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      maxLength={planNameMaxLength}
      helperText="What businesses see, e.g. Growth."
      error={error}
      autoComplete="off"
      required
    />
  );
}
