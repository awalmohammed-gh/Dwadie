type HangerIconProps = {
  /** The icon's size, e.g. "size-5" for 20px. */
  className: string;
};

// A clothes hanger, for questions about sizes. The icon set (lucide-react)
// has none, so it is drawn here in the same outline style. Hidden from screen
// readers: the words beside it say what it means.
//
// Server Component: no state.

export function HangerIcon({ className }: HangerIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M9.7 5.4a2.3 2.3 0 1 1 3.3 2.1c-.6.3-1 .8-1 1.5v.6" />
      <path d="M12 9.6 2.9 16c-1 .7-.5 2.2.7 2.2h16.8c1.2 0 1.7-1.5.7-2.2L12 9.6Z" />
    </svg>
  );
}
