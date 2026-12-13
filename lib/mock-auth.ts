// Pretend account actions for Phase 5. Nothing is sent anywhere: each
// function waits about a second, like a real server would, then answers.
// When the real backend exists, these functions are replaced and the forms
// stay the same.
//
// Sample accounts, so every outcome can be tried:
//   ama@example.com with the password Password123 signs in.
//   Any other email or password is turned down.
//   taken@example.com can't sign up again: it already has an account.

/** What every action answers: it worked, or here is why it didn't. */
export type AuthResult = { ok: true } | { ok: false; error: string };

const sampleEmail = "ama@example.com";
const samplePassword = "Password123";
const takenEmail = "taken@example.com";

const pretendDelay = 1000;

function waitForPretendServer(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, pretendDelay));
}

// Emails are compared without capitals or spaces at either end.
function sameEmail(a: string, b: string): boolean {
  return a.trim().toLowerCase() === b.trim().toLowerCase();
}

/** Sign in (5.11). */
export async function signIn(email: string, password: string): Promise<AuthResult> {
  await waitForPretendServer();
  if (sameEmail(email, sampleEmail) && password === samplePassword) {
    return { ok: true };
  }
  // The same message whether the email or the password is wrong, so the
  // form never reveals which emails have accounts.
  return {
    ok: false,
    error: "That email and password don't match an account. Check them and try again.",
  };
}

/** Create an account (5.12). */
export async function signUp(email: string): Promise<AuthResult> {
  await waitForPretendServer();
  if (sameEmail(email, takenEmail)) {
    return {
      ok: false,
      error: "An account already uses this email address. Sign in instead, or use another email.",
    };
  }
  return { ok: true };
}

/** Send the verification email again (5.13). */
export async function resendVerificationEmail(): Promise<AuthResult> {
  await waitForPretendServer();
  return { ok: true };
}

/** Send a password reset link (5.14). It always says yes, so nobody can use
    it to find out which emails have accounts. */
export async function requestPasswordReset(): Promise<AuthResult> {
  await waitForPretendServer();
  return { ok: true };
}

/** Save a new password (5.15). */
export async function resetPassword(): Promise<AuthResult> {
  await waitForPretendServer();
  return { ok: true };
}
