// Styles shared by the admin area's white panels (15.14, 15.15 and
// others), so they all look the same. Plain class lists, no React.

// White, light edge, 12px corners, 24px inside (20px on phones).
export const panelStyles = "rounded-xl border border-border bg-surface p-5 sm:p-6";

// 18px semibold heading, and an optional 14px grey line under it.
export const panelTitle = "font-heading text-lg font-semibold text-foreground";
export const panelDescription = "mt-1 text-sm text-muted-foreground";

// A list of facts: one column on phones, two from 640px, 16px and 24px
// apart.
export const factList = "mt-5 grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2";

// Each fact: a 13px grey name over a 14px dark value.
export const factName = "text-[13px] text-muted-foreground";
export const factValue = "mt-0.5 text-sm font-medium break-words text-foreground";

// A small 12px uppercase heading over a group of facts.
export const groupHeading =
  "text-xs font-semibold tracking-wide text-muted-foreground uppercase";
