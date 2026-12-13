import type { ReactNode } from "react";
import { AuthBrandPanel } from "@/components/auth/AuthBrandPanel";
import { AuthFormContainer } from "@/components/auth/AuthFormContainer";
import { Logo } from "@/components/layout/Logo";

// The frame of every authentication page (5.16, redesigned in RD5): from
// 1024px, the full photo brand panel (5.1) fills the left half and the form
// sits on plain white in the right half. Below 1024px the panel hides itself
// (BP6): the page is white, with the green logo at the top left and the form
// under it.
//
// Server Component (AU4). The route group's layout (app/(auth)/layout.tsx)
// uses it, so all five pages share it.

type AuthenticationLayoutProps = {
  /** The page's form or panel, e.g. <LoginForm />. */
  children: ReactNode;
};

// ── Styles ───────────────────────────────────────────────────

// The whole page (AU1, RD5): white, at least the screen's height. From
// 1024px, two equal columns side by side.
const pageStyles = "min-h-dvh flex-1 bg-surface lg:grid lg:grid-cols-2";

// The brand panel (AU2): from 1024px it stays in view while a long form
// scrolls (sticky), exactly one screen tall.
const panelStyles = "lg:sticky lg:top-0 lg:h-dvh";

// The form column (AU3, RD5).
// Phones: 24px side padding, 32px above and below, content from the top.
// From 1024px: 64px side padding, 48px above and below, the form centred
// from top to bottom.
const formColumnStyles =
  "flex min-h-dvh flex-col px-6 py-8 sm:px-10 lg:justify-center lg:px-16 lg:py-12";

// The green logo, only below 1024px (BP2): top left, 40px above the form.
const mobileLogoStyles = "mb-10 lg:hidden";

export function AuthenticationLayout({ children }: AuthenticationLayoutProps) {
  return (
    <div className={pageStyles}>
      <AuthBrandPanel className={panelStyles} />

      {/* The page's main content: the brand panel sits outside it, because
          nothing there is needed to sign in (BP7). */}
      <main className={formColumnStyles}>
        <div className={mobileLogoStyles}>
          <Logo />
        </div>
        <AuthFormContainer>{children}</AuthFormContainer>
      </main>
    </div>
  );
}
