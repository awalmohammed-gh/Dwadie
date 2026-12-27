import type { ReactNode } from "react";
import Link from "next/link";
import { Headset } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { PageContainer } from "@/components/layout/PageContainer";
import { copyrightYear } from "@/lib/footer";

// What is around the marketplace's checkout (17.26, redesigned in 17.47 to the
// owner's reference) and the page after it (18.4): the logo, the page's title and a way to get help. No
// search or menus, so nothing pulls the shopper away from the order.
//
// Server Component: no state.

// ── Styles ───────────────────────────────────────────────────

// A pale green-grey, so the white cards stand out without borders.
const pageStyles = "flex min-h-full flex-1 flex-col bg-muted";

// The title stays in the middle whatever is on each side of it.
const headerRow = "grid min-h-16 grid-cols-[1fr_auto_1fr] items-center gap-3 lg:min-h-20";
const titleStyles =
  "font-heading text-base font-extrabold tracking-tight min-[390px]:text-lg lg:text-[1.625rem]";

const helpLinkStyles =
  "inline-flex min-h-11 min-w-11 items-center justify-end gap-2.5 justify-self-end rounded-sm " +
  "text-sm leading-5 text-muted-foreground";

const footerRow =
  "flex flex-col-reverse items-center gap-x-6 gap-y-1 py-4 text-sm text-muted-foreground " +
  "sm:flex-row sm:justify-between";
const footerLink = "inline-flex min-h-8 items-center rounded-sm text-foreground hover:underline";

type CheckoutFrameProps = {
  title?: string;
  children: ReactNode;
};

export function CheckoutFrame({ title = "Place your order", children }: CheckoutFrameProps) {
  return (
    <div className={pageStyles}>
      <header className="bg-surface shadow-sm">
        <PageContainer className={headerRow}>
          <Logo className="justify-self-start" />
          <h1 className={titleStyles}>{title}</h1>
          <Link href="/contact" className={helpLinkStyles}>
            <Headset aria-hidden="true" className="size-6 shrink-0 text-forest" />
            <span className="max-sm:sr-only">
              Need help?{" "}
              <span className="block font-bold text-forest hover:underline">Contact us</span>
            </span>
          </Link>
        </PageContainer>
      </header>

      <main className="flex-1">
        <PageContainer className="pt-4 lg:pt-6 lg:pb-14">{children}</PageContainer>
      </main>

      <footer className="border-t border-border bg-surface">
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
