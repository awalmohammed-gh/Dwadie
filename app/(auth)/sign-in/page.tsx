import type { Metadata } from "next";
import { LoginForm } from "@/components/auth/LoginForm";

// /sign-in (5.11). The tab reads "Sign in | Dwadie".
export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to manage your business on Dwadie.",
};

export default function SignInPage() {
  return <LoginForm />;
}
