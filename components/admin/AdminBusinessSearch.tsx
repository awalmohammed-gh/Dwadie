import { useId, useRef } from "react";
import { Search, X } from "lucide-react";

// The search box above an admin table (15.9): a 44px box with a search
// icon, and a clear button once something is typed. Used for businesses,
// and with its own label for users and subscriptions too.
//
// No "use client" of its own: it is used inside the tables' Client
// Components, which give it the typed text and take each change.

type AdminBusinessSearchProps = {
  value: string;
  onChange: (value: string) => void;
  /** The label above the box. Defaults to "Search businesses". */
  label?: string;
  /** Example text inside the empty box. */
  placeholder?: string;
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// 14px label, 8px above the box, like the approved form fields.
const labelStyles = "mb-2 block text-sm font-medium text-foreground";

// The box and the parts placed on it.
const boxWrapper = "relative";

// 18px grey magnifying glass, 14px from the left edge.
const searchIconStyles =
  "pointer-events-none absolute top-1/2 left-3.5 size-4.5 -translate-y-1/2 text-muted-foreground";

// 44px white box, room for the icon on the left and the clear button on
// the right. The browser's own clear cross is hidden, so there's only one.
// The edge and focus colours match the approved Input.
const inputStyles =
  "h-11 w-full rounded-control border border-input bg-surface pr-12 pl-10 text-sm " +
  "text-foreground transition-colors duration-150 placeholder:text-muted-foreground " +
  "hover:border-muted-foreground focus-visible:border-primary focus-visible:outline-offset-0 " +
  "[&::-webkit-search-cancel-button]:hidden";

// A 36px clear button, 4px from the right edge, grey until hovered.
const clearButtonStyles =
  "absolute top-1/2 right-1 inline-flex size-9 -translate-y-1/2 items-center justify-center " +
  "rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground " +
  "focus-visible:-outline-offset-2";

export function AdminBusinessSearch({
  value,
  onChange,
  label = "Search businesses",
  placeholder = "Name, owner, email or town",
  className,
}: AdminBusinessSearchProps) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);

  // Clearing empties the box and puts the keyboard back in it, ready for
  // new words (the clear button itself disappears).
  function clear() {
    onChange("");
    inputRef.current?.focus();
  }

  return (
    <div className={className}>
      <label htmlFor={inputId} className={labelStyles}>
        {label}
      </label>

      <div className={boxWrapper}>
        <Search aria-hidden="true" className={searchIconStyles} />

        <input
          ref={inputRef}
          id={inputId}
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          autoComplete="off"
          className={inputStyles}
        />

        {value !== "" && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={clear}
            className={clearButtonStyles}
          >
            <X aria-hidden="true" className="size-4" />
          </button>
        )}
      </div>
    </div>
  );
}
