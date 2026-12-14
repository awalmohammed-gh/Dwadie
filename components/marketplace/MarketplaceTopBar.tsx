import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { PageContainer } from "@/components/layout/PageContainer";

// A plain Dwadie bar for marketplace pages that have no search of their
// own, such as a product's marketplace page (16.39): the Dwadie logo on
// the left and "Browse the marketplace" on the right.
//
// The full MarketplaceHeader (4.6) is not used here: its search needs the
// page to handle the words typed, and this page has no list to filter.
//
// Server Component: no state.

type MarketplaceTopBarProps = {
  /** For layout only (outer spacing). */
  className?: string;
};

// White with a light line under it, 64px tall.
const barStyles = "border-b border-border bg-surface";
const rowStyles = "flex h-16 items-center justify-between gap-4";

// "Browse the marketplace": 14px semibold green with an arrow, in a 44px
// tall area so it is easy to tap.
const linkStyles =
  "inline-flex min-h-11 items-center gap-1.5 rounded-sm text-sm font-semibold " +
  "text-primary hover:underline hover:underline-offset-4";

export function MarketplaceTopBar({ className }: MarketplaceTopBarProps) {
  let classes = barStyles;
  if (className !== undefined) {
    classes = `${barStyles} ${className}`;
  }

  return (
    <header className={classes}>
      <PageContainer>
        <div className={rowStyles}>
          <Logo />
          <Link href="/marketplace" className={linkStyles}>
            <ArrowLeft aria-hidden="true" className="size-4" />
            Browse the marketplace
          </Link>
        </div>
      </PageContainer>
    </header>
  );
}
