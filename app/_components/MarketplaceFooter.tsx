import Link from "next/link";
import { Logo } from "@/components/layout/Logo";
import { PageContainer } from "@/components/layout/PageContainer";
import { copyrightYear } from "@/lib/footer";
import { startSellingPageHref } from "@/lib/marketplace";

const exploreLinks = [
  { label: "All businesses", href: "#discover-businesses" },
  { label: "All products", href: "#shop-products" },
  { label: "Categories", href: "#categories" },
  { label: "Recently added", href: "#recently-added" },
  { label: "Shop by interest", href: "#shop-by-interest" },
];

const businessLinks = [
  { label: "Start selling", href: startSellingPageHref },
  { label: "Seller guide", href: `${startSellingPageHref}#how-it-works` },
  { label: "Business resources", href: `${startSellingPageHref}#features` },
  { label: "Advertise on Dwadie", href: `${startSellingPageHref}#pricing` },
];

const helpLinks = [
  { label: "Help center", href: `${startSellingPageHref}#faq` },
  { label: "Contact us", href: `${startSellingPageHref}#faq` },
  { label: "Terms of service", href: "/terms" },
  { label: "Privacy policy", href: "/privacy" },
  { label: "Cookie policy", href: "/cookies" },
];

export function MarketplaceFooter() {
  return (
    <footer className="border-t border-border bg-surface pt-12 pb-8">
      <PageContainer>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_1fr] lg:gap-10">
          {/* Column 1: Brand and summary */}
          <div className="lg:border-r lg:border-border/75 lg:pr-8">
            <Logo size="sm" />
            <p className="mt-2 max-w-60 text-xs leading-relaxed text-muted-foreground">
              A marketplace for Ghanaian businesses. Discover and shop from
              local stores across Ghana.
            </p>

            {/* Social icons go here once Dwadie has real accounts: add them
                to socialLinks in lib/footer.ts first. Never link to #top or a
                made-up address. */}
          </div>

          {/* Column 2: Explore */}
          <div>
            <h3 className="font-heading text-sm font-bold text-primary">
              Explore
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-muted-foreground">
              {exploreLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="rounded-xs transition-colors hover:text-primary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: For businesses */}
          <div>
            <h3 className="font-heading text-sm font-bold text-primary">
              For businesses
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-muted-foreground">
              {businessLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="rounded-xs transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Help & legal */}
          <div>
            <h3 className="font-heading text-sm font-bold text-primary">
              Help &amp; legal
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-muted-foreground">
              {helpLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="rounded-xs transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-10 border-t border-border pt-5 text-xs text-muted-foreground">
          © {copyrightYear} Dwadie. All rights reserved.
        </div>
      </PageContainer>
    </footer>
  );
}
