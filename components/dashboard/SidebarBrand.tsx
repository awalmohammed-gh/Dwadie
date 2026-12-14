import { Logo } from "@/components/layout/Logo";

// The "dwadie." wordmark at the top of the dashboard sidebar (7.1).
// Server Component: no state.
//
// Built on the approved Logo at its fixed "md" size, about 120px wide (SN2).
// Like everywhere else, the logo links to the homepage.

// 68px tall, the same height as the header beside it, so their bottom lines
// meet in one straight line. 24px from the sides, a light grey line under it.
const brandBar =
  "flex h-17 shrink-0 items-center border-b border-border/70 px-6";

export function SidebarBrand() {
  return (
    <div className={brandBar}>
      <Logo size="md" />
    </div>
  );
}
