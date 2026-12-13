// The checks for the sign in, sign up and password forms (Phase 5).
// Plain functions with no React, so every form uses exactly the same rules
// and the same wording.
//
// Each check returns the message to show, or undefined when the value is fine.

// ── Email (5.4) ──────────────────────────────────────────────

// Something, an @, something, a dot, something, with no spaces. Deliberately
// loose: the real check is the verification email (5.13).
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function checkEmail(email: string): string | undefined {
  const value = email.trim();
  if (value === "") {
    return "Enter your email address.";
  }
  if (!emailPattern.test(value)) {
    return "Enter an email address like name@example.com.";
  }
  return undefined;
}

// ── Name (5.12) ──────────────────────────────────────────────

export function checkFullName(name: string): string | undefined {
  if (name.trim() === "") {
    return "Enter your full name.";
  }
  return undefined;
}

// ── Phone (5.12) ─────────────────────────────────────────────

// A Ghana mobile number: 0 and 9 more digits (024 123 4567), or +233 and
// 9 digits (+233 24 123 4567). Spaces and dashes typed by the shopper are
// ignored.
const ghanaPhonePattern = /^(0\d{9}|\+233\d{9})$/;

export function checkPhone(phone: string): string | undefined {
  const digits = phone.replace(/[\s-]/g, "");
  if (digits === "") {
    return "Enter your phone number.";
  }
  if (!ghanaPhonePattern.test(digits)) {
    return "Enter a Ghana number, like 024 123 4567.";
  }
  return undefined;
}

// ── Passwords (5.7, 5.11, 5.12, 5.15) ────────────────────────

/** One rule a new password must meet, shown in the requirements list (5.7). */
export type PasswordRule = {
  label: string;
  isMet: (password: string) => boolean;
};

/** The rules for a new password, in the order they are listed. */
export const passwordRules: PasswordRule[] = [
  { label: "At least 8 characters", isMet: (password) => password.length >= 8 },
  { label: "At least one letter", isMet: (password) => /\p{L}/u.test(password) },
  { label: "At least one number", isMet: (password) => /\d/.test(password) },
];

/** For signing in: any password is checked by the account, so it only needs
    to be filled in. */
export function checkCurrentPassword(password: string): string | undefined {
  if (password === "") {
    return "Enter your password.";
  }
  return undefined;
}

/** For a new password (sign up and reset): filled in and meeting every rule. */
export function checkNewPassword(password: string): string | undefined {
  if (password === "") {
    return "Enter a password.";
  }
  const meetsEveryRule = passwordRules.every((rule) => rule.isMet(password));
  if (!meetsEveryRule) {
    return "Your password doesn't meet the requirements below yet.";
  }
  return undefined;
}

/** For typing the new password a second time (5.15). */
export function checkPasswordsMatch(
  password: string,
  confirmation: string,
): string | undefined {
  if (confirmation === "") {
    return "Enter your new password again.";
  }
  if (confirmation !== password) {
    return "The two passwords don't match.";
  }
  return undefined;
}

// ── Terms (5.8) ──────────────────────────────────────────────

export function checkTermsAccepted(accepted: boolean): string | undefined {
  if (!accepted) {
    return "Agree to the terms and privacy policy to create an account.";
  }
  return undefined;
}

// ── Helpers for the forms ────────────────────────────────────

/** True when no field has a message. */
export function hasNoErrors(errors: Record<string, string | undefined>): boolean {
  return Object.values(errors).every((message) => message === undefined);
}
