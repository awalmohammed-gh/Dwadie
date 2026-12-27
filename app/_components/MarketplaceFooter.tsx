import Link from "next/link";
import { Logo } from "@/components/layout/Logo";
import { PageContainer } from "@/components/layout/PageContainer";
import { SocialPlatformIcon } from "@/components/ui/SocialPlatformIcon";
import { copyrightYear, officialSocialLinks } from "@/lib/footer";
import {
  cartPageHref,
  favoritesPageHref,
  marketplaceDealsHref,
  marketplacePageHref,
  startSellingPageHref,
} from "@/lib/marketplace";

// The marketplace footer, on dark green (17.42): four groups of links, the
// logo after a thin line, and the copyright underneath. Every link leads to
// a page or section that exists.
//
// Phones: the groups two by two, then the logo. From 1024px one row.

const groups = [
  {
    heading: "Get to Know Us",
    links: [
      { label: "About Dwadie", href: "/about" },
      { label: "Contact us", href: "/contact" },
      { label: "Terms", href: "/terms" },
      { label: "Privacy", href: "/privacy" },
    ],
  },
  {
    heading: "Make Money with Us",
    links: [
      { label: "Sell on Dwadie", href: startSellingPageHref },
      { label: "What vendors get", href: `${startSellingPageHref}#features` },
      { label: "How it works", href: `${startSellingPageHref}#how-it-works` },
      { label: "Vendor sign in", href: "/sign-in" },
    ],
  },
  {
    heading: "Pricing & Deals",
    links: [
      { label: "Vendor pricing", href: `${startSellingPageHref}#pricing` },
      { label: "Today's Deals", href: marketplaceDealsHref },
      { label: "All products", href: marketplacePageHref },
    ],
  },
  {
    heading: "Help & Support",
    links: [
      { label: "Help", href: "/help" },
      { label: "Your cart", href: cartPageHref },
      { label: "Your favorites", href: favoritesPageHref },
    ],
  },
];

// ── Styles ───────────────────────────────────────────────────

const layoutStyles =
  "grid grid-cols-2 gap-x-5 gap-y-9 pt-12 pb-10 sm:grid-cols-4 lg:grid-cols-[1fr_1fr_1fr_1fr_1.25fr] lg:pt-14";

// 32px tall rows, so links one under another are easy to tap.
const linkStyles =
  "inline-flex min-h-8 items-center rounded-xs text-sm text-surface/90 hover:text-surface hover:underline focus-visible:outline-gold";

// A whole row below 1024px; after a thin line from 1024px.
const logoAreaStyles =
  "col-span-2 sm:col-span-4 lg:col-span-1 lg:border-l lg:border-surface/20 lg:pl-8";

const socialNames = {
  whatsapp: "WhatsApp",
  facebook: "Facebook",
  instagram: "Instagram",
  tiktok: "TikTok",
};

export function MarketplaceFooter() {
  return (
    <footer className="bg-forest text-surface">
      <PageContainer className={layoutStyles}>
        {groups.map((group) => (
          <div key={group.heading}>
            <h2 className="text-[15px] font-bold">{group.heading}</h2>
            <ul className="mt-2.5">
              {group.links.map(({ href, label }) => (
                <li key={label}>
                  <Link href={href} className={linkStyles}>{label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className={logoAreaStyles}>
          <Logo colour="white" className="-mt-2.5" />
          <p className="text-[15px] font-bold">Shop local. Grow together.</p>
          <p className="mt-1.5 max-w-[34ch] text-sm leading-relaxed text-surface/90">
            A Ghanaian marketplace for independent WhatsApp merchants.
          </p>
          {/* Empty until Dwadie's official accounts exist (lib/footer.ts). */}
          {officialSocialLinks.length > 0 && (
            <ul className="mt-2 -ml-2.5 flex">
              {officialSocialLinks.map(({ platform, href }) => (
                <li key={platform}>
                  <a href={href} aria-label={`Dwadie on ${socialNames[platform]}`} className="grid size-11 place-items-center">
                    <SocialPlatformIcon platform={platform} className="size-5" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </PageContainer>
      <PageContainer>
        <p className="border-t border-surface/20 py-6 text-[13px] text-surface/90">
          © {copyrightYear} Dwadie Marketplace, Ghana. All rights reserved.
        </p>
      </PageContainer>
    </footer>
  );
}
