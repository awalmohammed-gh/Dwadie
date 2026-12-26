import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, LockKeyhole } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { PageContainer } from "@/components/layout/PageContainer";
import { copyrightYear } from "@/lib/footer";

// What is around the checkout (17.26): a quiet header and a one-line footer,
// with no search or menus, so nothing pulls the shopper away from the order.
//
// Server Component: no state.

type CheckoutFrameProps = {
  /** Where the shopper came from, on the left of the header. */
  back: { label: string; href: string };
  children: ReactNode;
};

// ── Styles ───────────────────────────────────────────────────

// Warm off-white, as on the owner's design. The cards on it are white.
const pageStyles = "flex min-h-full flex-1 flex-col bg-[#fcf9f5]";

const headerRow = "flex min-h-16 items-center gap-3 text-sm sm:gap-5 lg:min-h-18 lg:text-[15px]";
const dividerStyles = "h-6 w-px bg-input/50";
const headerLink =
  "inline-flex min-h-11 items-center gap-2 rounded-sm font-medium text-foreground " +
  "hover:text-forest hover:underline hover:underline-offset-4";

const footerRow =
  "flex flex-col-reverse items-center gap-x-6 gap-y-1 py-4 text-sm text-muted-foreground " +
  "sm:flex-row sm:justify-between";
const footerLink = "inline-flex min-h-8 items-center rounded-sm text-foreground hover:underline";

export function CheckoutFrame({ back, children }: CheckoutFrameProps) {
  return (
    <div className={pageStyles}>
      <header className="border-b border-border">
        <PageContainer className={headerRow}>
          <Logo />
          <span aria-hidden="true" className={dividerStyles} />
          <Link href={back.href} className={headerLink}>
            <ArrowLeft aria-hidden="true" className="size-4.5 shrink-0 text-forest" />
            {back.label}
          </Link>

          <div className="ml-auto hidden items-center gap-5 md:flex">
            <Link href="/help" className={headerLink}>Need help?</Link>
            <span aria-hidden="true" className={dividerStyles} />
            <span className="inline-flex items-center gap-2 font-medium">
              <LockKeyhole aria-hidden="true" className="size-4.5 text-forest" /> Secure checkout
            </span>
          </div>
        </PageContainer>
      </header>

      <main className="flex-1">
        <PageContainer className="pt-6 pb-10 lg:pt-8 lg:pb-12">{children}</PageContainer>
      </main>

      <footer className="border-t border-border">
        <PageContainer className={footerRow}>
          <p>
            © {copyrightYear} <strong className="text-foreground">dwadie.</strong> All rights reserved.
          </p>
          <nav aria-label="Checkout help" className="flex items-center gap-4">
            <Link href="/terms" className={footerLink}>Terms of Use</Link>
            <span aria-hidden="true" className="h-4 w-px bg-input/60" />
            <Link href="/help" className={footerLink}>Help</Link>
          </nav>
        </PageContainer>
      </footer>
    </div>
  );
}
