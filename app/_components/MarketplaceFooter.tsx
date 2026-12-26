import Link from "next/link";
import { Heart } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { PageContainer } from "@/components/layout/PageContainer";
import { SocialPlatformIcon } from "@/components/ui/SocialPlatformIcon";
import { copyrightYear, officialSocialLinks } from "@/lib/footer";
import { marketplaceDealsHref, marketplacePageHref, startSellingPageHref } from "@/lib/marketplace";

// The marketplace footer: the logo and what Dwadie is, four groups of links
// and "Proudly Ghanaian". Every link leads to a page or section that exists.
//
// Phones: the logo, then the groups two by two. From 640px the groups are in
// one row; from 1024px everything is.

const groups = [
  {
    heading: "Shop",
    links: [
      { label: "All Products", href: marketplacePageHref },
      { label: "Categories", href: "/#shop-by-category" },
      { label: "Today's Deals", href: marketplaceDealsHref },
      { label: "New Arrivals", href: "/#new-arrivals" },
      { label: "Trending Products", href: "/#trending-products" },
    ],
  },
  {
    heading: "For Businesses",
    links: [
      { label: "Become a Vendor", href: startSellingPageHref },
      { label: "Vendor Resources", href: `${startSellingPageHref}#features` },
      { label: "Pricing", href: `${startSellingPageHref}#pricing` },
      { label: "Vendor Sign In", href: "/sign-in" },
    ],
  },
  {
    heading: "Help",
    links: [
      { label: "Help Center", href: "/help" },
      { label: "How Dwadie Works", href: `${startSellingPageHref}#how-it-works` },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    heading: "About Dwadie",
    links: [
      { label: "Our Story", href: "/about" },
      { label: "Terms", href: "/terms" },
      { label: "Privacy", href: "/privacy" },
    ],
  },
];

// ── Styles ───────────────────────────────────────────────────

const layoutStyles =
  "grid grid-cols-2 gap-x-5 gap-y-7 " +
  "sm:grid-cols-4 lg:grid-cols-[1.6fr_1fr_1fr_1fr_1fr_auto]";

// The logo and "Proudly Ghanaian" take a whole row each below 1024px.
const fullRowStyles = "col-span-2 sm:col-span-4 lg:col-span-1";

// 28px tall rows, so links one under another are easy to tap.
const linkStyles =
  "inline-flex min-h-7 items-center rounded-xs text-[13px] text-foreground hover:text-primary hover:underline";

const socialNames = {
  whatsapp: "WhatsApp",
  facebook: "Facebook",
  instagram: "Instagram",
  tiktok: "TikTok",
};

export function MarketplaceFooter() {
  return (
    <footer className="bg-sand py-12 lg:py-14">
      <PageContainer className={layoutStyles}>
        <div className={fullRowStyles}>
          <Logo size="md" />
          <p className="text-sm font-bold text-foreground">Shop local. Grow together.</p>
          <p className="mt-1.5 max-w-[34ch] text-[13px] leading-snug text-muted-foreground">
            A Ghanaian marketplace for independent WhatsApp merchants.
          </p>
          {/* Empty until Dwadie's official accounts exist (lib/footer.ts). */}
          {officialSocialLinks.length > 0 && (
            <ul className="mt-2 -ml-2.5 flex">
              {officialSocialLinks.map(({ platform, href }) => (
                <li key={platform}>
                  <a href={href} aria-label={`Dwadie on ${socialNames[platform]}`} className="grid size-11 place-items-center text-forest">
                    <SocialPlatformIcon platform={platform} className="size-5" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        {groups.map((group) => (
          <div key={group.heading}>
            <h2 className="text-sm font-bold text-forest">{group.heading}</h2>
            <ul className="mt-1.5">
              {group.links.map(({ href, label }) => (
                <li key={label}>
                  <Link href={href} className={linkStyles}>{label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className={`${fullRowStyles} self-center lg:border-l lg:border-primary/20 lg:py-5 lg:pl-8`}>
          <p className="flex items-center gap-1.5 text-sm font-bold text-forest">
            Proudly Ghanaian <Heart aria-hidden="true" className="size-4 fill-[#d63b51] text-[#d63b51]" />
          </p>
          <p className="mt-2 text-xs text-muted-foreground">© {copyrightYear} Dwadie. All rights reserved.</p>
        </div>
      </PageContainer>
    </footer>
  );
}
