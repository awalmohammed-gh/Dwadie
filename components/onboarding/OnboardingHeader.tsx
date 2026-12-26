import Link from "next/link";
import { X } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { PageContainer } from "@/components/layout/PageContainer";

// The bar across the top of the store setup (6.1): white, 64px tall, the
// green logo on the left and "Exit" on the right, with a light line under it.
// No site menu, so nothing pulls the vendor away from setting up (OH1).
//
// Server Component (OH4): two links, no state.

type OnboardingHeaderProps = {
  /** Where "Exit" goes. Defaults to the homepage (OH3). */
  exitHref?: string;
};

// ── Styles ───────────────────────────────────────────────────

// The bar (OH1): white, 64px, a 1px light line under it.
const barStyles = "border-b border-border bg-surface";

// The row inside the approved PageContainer (as wide as the rest of the
// site): 64px tall, logo and exit at either end.
const rowStyles = "flex h-16 items-center justify-between";

// "Exit" (OH2): 14px grey text with an X, 44px tall so it is easy to tap,
// darker with a soft grey behind it on hover.
const exitStyles =
  "inline-flex min-h-11 items-center gap-1.5 rounded-control px-3 text-sm font-medium " +
  "text-muted-foreground transition-colors hover:bg-muted hover:text-foreground";

export function OnboardingHeader({ exitHref = "/" }: OnboardingHeaderProps) {
  return (
    <header className={barStyles}>
      <PageContainer className={rowStyles}>
        <div className="flex items-center gap-4">
          <Logo size="sm" />
          <span className="border-l border-border pl-4 text-sm font-semibold text-muted-foreground">
            Store setup
          </span>
        </div>
        <Link href={exitHref} className={exitStyles}>
          <X aria-hidden="true" className="size-4" />
          Exit
          <span className="sr-only"> store setup</span>
        </Link>
      </PageContainer>
    </header>
  );
}
