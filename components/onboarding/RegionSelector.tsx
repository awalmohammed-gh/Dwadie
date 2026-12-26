import { Select } from "@/components/ui/Select";
import { ghanaRegions } from "@/lib/onboarding";

// The region list (6.10): the approved Select with Ghana's 16 regions
// (RG1), starting on "Choose a region".
//
// Used inside the onboarding's Client Component (6.19, RG3), which passes the
// value and is told of each change.

type RegionSelectorProps = {
  value: string;
  /** Called with the chosen region. */
  onChange: (value: string) => void;
  /** The message to show, e.g. "Choose your region." */
  error?: string;
  /** Marks the list with a star. Left out in the onboarding. */
  required?: boolean;
  /** For layout only. */
  className?: string;
};

export function RegionSelector({ value, onChange, error, required, className }: RegionSelectorProps) {
  return (
    <Select
      label="Region"
      name="region"
      placeholder="Choose a region"
      // The onboarding leaves required out, like the category (CG2): Continue
      // checks the choice.
      required={required}
      // "address-level1": browsers can fill the region from a saved address.
      autoComplete="address-level1"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      error={error}
      className={className}
    >
      {ghanaRegions.map((region) => (
        <option key={region} value={region}>
          {region}
        </option>
      ))}
    </Select>
  );
}
