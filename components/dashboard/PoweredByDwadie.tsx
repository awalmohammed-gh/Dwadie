import Link from "next/link";

// "Powered by Dwadie", small, at the bottom of the dashboard's menu and of
// the Settings pages (18.6). The dashboard carries the vendor's own name, so
// this is where Dwadie's is, and the way to its homepage.
// Server Component: no state.

type PoweredByDwadieProps = {
  /** For layout only (outer spacing). */
  className?: string;
};

const linkStyles =
  "inline-flex min-h-11 items-center gap-1 rounded-sm text-xs text-muted-foreground " +
  "transition-colors duration-150 hover:text-foreground";

export function PoweredByDwadie({ className }: PoweredByDwadieProps) {
  return (
    <p className={className}>
      <Link href="/" className={linkStyles}>
        Powered by <span className="font-heading font-bold text-primary">Dwadie</span>
      </Link>
    </p>
  );
}
