import type { Metadata } from "next";
import { RegistrationForm } from "@/components/auth/RegistrationForm";

// /sign-up (5.12), where "Start selling" leads. The tab reads
// "Create your account | Dwadie".
export const metadata: Metadata = {
  title: "Create your account",
  description: "Start selling on Dwadie in a few minutes.",
};

export default function SignUpPage() {
  return <RegistrationForm />;
}
