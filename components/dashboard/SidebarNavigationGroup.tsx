import type { ReactNode } from "react";

// A column of sidebar links with an optional small heading (7.4).
// Server Component: no state.
//
// Usage:
//   <SidebarNavigationGroup label="Account">
//     <li><SidebarNavigationItem … /></li>
//   </SidebarNavigationGroup>

type SidebarNavigationGroupProps = {
  /** Small grey heading above the links, e.g. "Account". Leave out for none. */
  label?: string;
  /** The links, each inside its own <li>. */
  children: ReactNode;
};

// ── Styles ───────────────────────────────────────────────────

// 12px uppercase grey heading, lined up with the links' text (SN4).
// #5B6C63 on white is 5.6:1.
const labelStyles =
  "mb-2 px-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground";

// The links stacked with 4px between them, as the brief asks.
const listStyles = "flex flex-col gap-1";

export function SidebarNavigationGroup({ label, children }: SidebarNavigationGroupProps) {
  return (
    <div>
      {/* Seen on screen only: screen readers hear the same words once, as the
          list's name (SN4). */}
      {label && (
        <p aria-hidden="true" className={labelStyles}>
          {label}
        </p>
      )}

      <ul aria-label={label} className={listStyles}>
        {children}
      </ul>
    </div>
  );
}
