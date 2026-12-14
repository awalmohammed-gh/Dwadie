import { SocialPlatformIcon } from "@/components/ui/SocialPlatformIcon";
import type { SocialLink, SocialPlatform } from "@/lib/types";

// Server Component (3.30): no state or browser code.
// Round icon links to Dwadie's official social accounts, built from data
// (`officialSocialLinks` in lib/footer.ts).
//
// No links to accounts that don't exist (brief): the footer's list is empty
// until the accounts are real, and with an empty list this component shows
// nothing at all.

type FooterSocialLinksProps = {
  /** Official accounts only, in display order. */
  links: SocialLink[];
  /** For layout only (outer spacing), e.g. from the footer (3.32). */
  className?: string;
};

// The icons themselves live in components/ui/SocialPlatformIcon.tsx, shared
// with the store page (SVT2). Same drawings, same 20px size.

/** The name screen readers hear for each platform's link. */
const platformLabels: Record<SocialPlatform, string> = {
  whatsapp: "Dwadie on WhatsApp",
  instagram: "Dwadie on Instagram",
  facebook: "Dwadie on Facebook",
  tiktok: "Dwadie on TikTok",
};

// ── Styles ───────────────────────────────────────────────────
//   flex flex-wrap gap-2 → icons in a row, 8px apart, wrapping if needed
const listStyles = "flex flex-wrap gap-2";

//   inline-flex size-10 items-center justify-center → 40 × 40px target,
//                                                     icon centred
//   rounded-full                  → circle
//   border border-primary-soft/30 → faint light-green ring
//   text-primary-soft             → light green icon (9.99 : 1 on #113F36)
//   transition-colors duration-150
//   hover:bg-surface/10 hover:text-surface → slightly lighter, white icon on hover
//   focus-visible:outline-accent  → lime focus outline, which shows on dark green
const linkStyles =
  "inline-flex size-10 items-center justify-center rounded-full " +
  "border border-primary-soft/30 text-primary-soft " +
  "transition-colors duration-150 hover:bg-surface/10 hover:text-surface " +
  "focus-visible:outline-accent";

// 20px icon.
const iconStyles = "size-5";

export function FooterSocialLinks({ links, className }: FooterSocialLinksProps) {
  // Nothing to show until official accounts exist.
  if (links.length === 0) {
    return null;
  }

  const listClasses = [listStyles, className].filter(Boolean).join(" ");

  // Plain <a> rather than next/link: these go to other websites.
  // aria-label gives each icon-only link its name, e.g. "Dwadie on Instagram".
  // role="list" keeps the list announced in Safari.
  return (
    <ul role="list" className={listClasses}>
      {links.map((link) => {
        return (
          <li key={link.platform}>
            <a
              href={link.href}
              aria-label={platformLabels[link.platform]}
              className={linkStyles}
            >
              <SocialPlatformIcon platform={link.platform} className={iconStyles} />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
