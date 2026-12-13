import { Logo } from "@/components/layout/Logo";

// The "dwadie." wordmark at the top of the dashboard sidebar (7.1).
// Server Component: no state.
//
// Built on the approved Logo at its fixed "md" size, about 120px wide (SN2).
// Like everywhere else, the logo links to the homepage.

// 24px of space on every side, as the brief asks.
const brandSpacing = "p-6";

export function SidebarBrand() {
  return (
    <div className={brandSpacing}>
      <Logo size="md" />
    </div>
  );
}
