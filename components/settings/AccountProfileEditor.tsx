import { EmailField } from "@/components/auth/EmailField";
import { SettingsSection } from "@/components/settings/SettingsSection";
import { Input } from "@/components/ui/Input";
import type { AccountSettingsValues } from "@/lib/settings";

// The owner's own details (12.14): full name, email and phone number, with
// the same fields and checks as the sign up form (5.12, ST6). These are
// for Dwadie to reach the owner, not shown to customers.
//
// Server Component: no state. The account form keeps the values.

type AccountProfileEditorProps = {
  values: AccountSettingsValues;
  /** The messages to show now, by field name. */
  errors: Record<string, string | undefined>;
  onChange: (field: keyof AccountSettingsValues, value: string) => void;
};

// The fields one under another, 24px apart, no wider than 560px.
const fieldsStyles = "flex max-w-140 flex-col gap-6";

export function AccountProfileEditor({ values, errors, onChange }: AccountProfileEditorProps) {
  return (
    <SettingsSection
      title="Personal information"
      description="Used to sign in and to reach you about your account. Customers don't see it."
    >
      <div className={fieldsStyles}>
        <Input
          label="Full name"
          name="fullName"
          autoComplete="name"
          value={values.fullName}
          onChange={(event) => onChange("fullName", event.target.value)}
          error={errors.fullName}
        />
        <EmailField
          value={values.email}
          onChange={(event) => onChange("email", event.target.value)}
          error={errors.email}
        />
        <Input
          label="Phone number"
          type="tel"
          name="phone"
          autoComplete="tel"
          inputMode="tel"
          helperText="A Ghana number, like 024 123 4567."
          value={values.phone}
          onChange={(event) => onChange("phone", event.target.value)}
          error={errors.phone}
        />
      </div>
    </SettingsSection>
  );
}
