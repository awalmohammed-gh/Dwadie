import type { ComponentProps } from "react";
import { Input } from "@/components/ui/Input";

// The email box for the authentication forms (5.4): the approved Input with
// the settings an email needs. The rule for a valid email is checkEmail in
// lib/auth-validation.ts, which the forms use.
//
// Server-compatible (EF4): it only passes settings to Input.

type EmailFieldProps = Omit<ComponentProps<typeof Input>, "type" | "label"> & {
  /** Defaults to "Email address". */
  label?: string;
};

export function EmailField({
  label = "Email address",
  name = "email",
  placeholder = "you@example.com",
  ...inputProps
}: EmailFieldProps) {
  return (
    <Input
      // type email (EF1): phones show the keyboard with @ and .
      type="email"
      label={label}
      name={name}
      placeholder={placeholder}
      // The browser and password managers can fill it in (EF2).
      autoComplete="email"
      // No capital letter or spelling fixes while typing an address (EF2).
      autoCapitalize="none"
      autoCorrect="off"
      spellCheck={false}
      {...inputProps}
    />
  );
}
