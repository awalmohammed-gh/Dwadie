import { Logo } from "@/components/layout/Logo";

// The top of the admin sidebar (15.1): the white "dwadie." wordmark with a
// small "Admin workspace" label under it, so it's clear at a glance that
// this is the platform's admin area, not a vendor's dashboard.
// Server Component: no state.
//
// Built on the approved Logo in white (ADB1). Here the logo leads to the
// admin overview instead of the homepage (ADB3).

// ── Styles ───────────────────────────────────────────────────

// 68px tall, the same height as the header beside it, so their bottom
// lines meet in one straight line. 20px from the sides, and a faint white
// line under it (white at 15% on forest green).
const brandBar =
  "flex h-17 shrink-0 flex-col justify-center border-b border-surface/15 px-5";

// The wordmark's link is 44px tall; pulling the label up 6px keeps the
// pair together and inside the 68px bar.
const labelStyles =
  "-mt-1.5 text-xs font-semibold tracking-wide text-surface/70";

export function AdminBrand() {
  return (
    <div className={brandBar}>
      <Logo
        colour="white"
        size="md"
        href="/admin"
        linkLabel="Dwadie admin overview"
        className="self-start"
      />
      {/* White at 70% on forest green: 6.6:1 (ADB2). */}
      <p className={labelStyles}>Admin workspace</p>
    </div>
  );
}
