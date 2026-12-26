import type { Metadata } from "next";
import { Suspense } from "react";
import { VerificationPanel } from "@/components/auth/VerificationPanel";

// /verify-email (5.13), opened after signing up as
// /verify-email?email=ama%40example.com. The tab reads
// "Check your email | Dwadie".
export const metadata: Metadata = {
  title: "Check your email",
  robots: { index: false },
};

// The email address comes from the address bar, which is only known when
// someone opens the page. Next.js reads it inside <Suspense> (AU5), so the
// rest of the page is ready straight away; until then the panel says
// "your email address".
export default function VerifyEmailPage({ searchParams }: PageProps<"/verify-email">) {
  return (
    <Suspense fallback={<VerificationPanel />}>
      {searchParams.then(({ email }) => (
        <VerificationPanel email={readEmail(email)} />
      ))}
    </Suspense>
  );
}

// ?email= can be missing or appear twice; only a single address is used.
function readEmail(value: string | string[] | undefined): string | undefined {
  if (typeof value === "string" && value !== "") {
    return value;
  }
  return undefined;
}
