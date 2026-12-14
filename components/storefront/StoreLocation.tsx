import { MapPin } from "lucide-react";

// Where the store is (10.8, SV5): a small pin and 13px grey text, e.g.
// "Fashion · Accra, Ghana" with the store's category first.
//
// Server Component: no state.

type StoreLocationProps = {
  /** e.g. "Accra, Ghana". */
  location: string;
  /** Shown before the location, e.g. "Fashion". Optional. */
  category?: string;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// Pin and text in a row, 6px apart, 13px grey.
const rowStyles = "flex items-center gap-1.5 text-[13px] text-muted-foreground";

// A 16px pin that never shrinks.
const iconStyles = "size-4 shrink-0";

export function StoreLocation({
  location,
  category,
  className,
}: StoreLocationProps) {
  let rowClasses = rowStyles;
  if (className) {
    rowClasses = `${rowStyles} ${className}`;
  }

  let text = location;
  if (category) {
    text = `${category} · ${location}`;
  }

  return (
    <p className={rowClasses}>
      <MapPin aria-hidden="true" className={iconStyles} />
      <span>{text}</span>
    </p>
  );
}
