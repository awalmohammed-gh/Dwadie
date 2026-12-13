import { AuthenticationLayout } from "@/components/auth/AuthenticationLayout";

// The shared frame of the five authentication pages (5.16). The (auth)
// folder is a route group: its name is not part of the addresses, so the
// pages are /sign-in, /sign-up, /verify-email, /forgot-password and
// /reset-password.
export default function AuthLayout({ children }: LayoutProps<"/">) {
  return <AuthenticationLayout>{children}</AuthenticationLayout>;
}
