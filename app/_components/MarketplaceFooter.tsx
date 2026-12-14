import Link from "next/link";
import { Logo } from "@/components/layout/Logo";
import { PageContainer } from "@/components/layout/PageContainer";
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
  { label: "Advertise on dwadie", href: `${startSellingPageHref}#pricing` },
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
          {/* Column 1: Brand, Summary & Socials */}
          <div className="lg:border-r lg:border-border/75 lg:pr-8">
            <Logo size="sm" />
            <p className="mt-2 max-w-60 text-xs leading-relaxed text-muted-foreground">
              A marketplace for Ghanaian businesses. Discover and shop from
              local stores across Ghana.
            </p>

            {/* 4 Forest-Green Social Icons: Instagram, Facebook, TikTok, YouTube */}
            <div className="mt-4 flex items-center gap-3 text-primary">
              <a
                href="#top"
                aria-label="Dwadie on Instagram"
                className="inline-flex size-7 items-center justify-center rounded-md transition-colors hover:bg-primary-soft"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="size-4.5 fill-none stroke-current stroke-[2]"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle
                    cx="17.5"
                    cy="6.5"
                    r="1"
                    className="fill-current stroke-none"
                  />
                </svg>
              </a>

              <a
                href="#top"
                aria-label="Dwadie on Facebook"
                className="inline-flex size-7 items-center justify-center rounded-md transition-colors hover:bg-primary-soft"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="size-4.5 fill-current"
                >
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z" />
                </svg>
              </a>

              <a
                href="#top"
                aria-label="Dwadie on TikTok"
                className="inline-flex size-7 items-center justify-center rounded-md transition-colors hover:bg-primary-soft"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="size-4 fill-current"
                >
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                </svg>
              </a>

              <a
                href="#top"
                aria-label="Dwadie on YouTube"
                className="inline-flex size-7 items-center justify-center rounded-md transition-colors hover:bg-primary-soft"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="size-4.5 fill-current"
                >
                  <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8zM10 15.1V8.9l5.2 3.1-5.2 3.1z" />
                </svg>
              </a>
            </div>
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
          © 2025 Dwadie. All rights reserved.
        </div>
      </PageContainer>
    </footer>
  );
}
