import type { Metadata } from "next";
import { ForgotPasswordForm } from "@/components/auth/ForgotPasswordForm";

// /forgot-password (5.14), from "Forgot password?" on the sign in form.
export const metadata: Metadata = {
  title: "Forgot your password",
  robots: { index: false },
};

export default function ForgotPasswordPage() {
  return <ForgotPasswordForm />;
}
