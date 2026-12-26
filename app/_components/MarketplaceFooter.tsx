import Link from "next/link";
import { Heart } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { PageContainer } from "@/components/layout/PageContainer";
import { copyrightYear } from "@/lib/footer";
import { marketplaceDealsHref, marketplacePageHref, startSellingPageHref } from "@/lib/marketplace";

const groups = [
  {
    heading: "Explore",
    links: [
      { label: "All Products", href: marketplacePageHref },
      { label: "Featured Stores", href: "/#featured-businesses" },
      { label: "Categories", href: "/#shop-by-category" },
      { label: "Deals & Offers", href: marketplaceDealsHref },
    ],
  },
  {
    heading: "For Businesses",
    links: [
      { label: "Start Selling", href: startSellingPageHref },
      { label: "Vendor Resources", href: `${startSellingPageHref}#features` },
      { label: "Pricing", href: `${startSellingPageHref}#pricing` },
      { label: "Vendor Sign In", href: "/sign-in" },
    ],
  },
  {
    heading: "Help",
    links: [
      { label: "Help Center", href: `${startSellingPageHref}#faq` },
      { label: "How Dwadie Works", href: `${startSellingPageHref}#how-it-works` },
    ],
  },
];

// "Proudly Ghanaian": its own full row below 1024px (2 columns on phones,
// 4 from 640px); from 1024px the last column, with a divider on its left
// like the link groups.
const proudlyGhanaianStyles =
  "col-span-2 inline-flex items-center gap-1.5 self-start text-xs font-bold text-primary " +
  "sm:col-span-4 lg:col-span-1 lg:border-l lg:border-border lg:pl-5";

// The marketplace footer: the logo and tagline, three groups of links and
// "Proudly Ghanaian". 2 columns on phones, 4 from 640px, 5 from 1024px.
export function MarketplaceFooter() {
  return (
    <footer className="border-t border-border bg-surface py-7 sm:py-9">
      <PageContainer className="grid grid-cols-2 gap-x-5 gap-y-6 sm:grid-cols-4 lg:grid-cols-[1.35fr_1fr_1fr_1fr_auto]">
        <div className="col-span-2 sm:col-span-1">
          <Logo size="md" />
          <p className="mt-0.5 text-xs font-bold text-foreground">Shop Local. Grow Together.</p>
          <p className="mt-3 text-xs text-muted-foreground">© {copyrightYear} Dwadie. All rights reserved.</p>
        </div>
        {groups.map((group) => (
          <div key={group.heading} className="lg:border-l lg:border-border lg:pl-5">
            <h2 className="font-heading text-sm font-extrabold text-primary">{group.heading}</h2>
            <ul className="mt-2 space-y-1.5 text-xs text-muted-foreground">
              {group.links.map(({ href, label }) => (
                <li key={label}>
                  <Link href={href} className="rounded-xs hover:text-primary hover:underline">{label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <p className={proudlyGhanaianStyles}>
          Proudly Ghanaian <Heart aria-hidden="true" className="size-3.5 fill-[#d63b51] text-[#d63b51]" />
        </p>
      </PageContainer>
    </footer>
  );
}
