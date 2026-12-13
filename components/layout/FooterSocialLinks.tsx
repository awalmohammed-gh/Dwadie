import type { ReactElement } from "react";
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

// ── Icons ────────────────────────────────────────────────────
// The installed icon set (lucide-react 1.x) has no brand icons, so these
// four are drawn here, in the same outline style: 24 × 24 grid, 2px line,
// rounded ends. Simple outlines, not the platforms' official logo files.
// Small helper parts used only by this component (structure rule 3).

/** The shared outline settings every icon below uses. */
function OutlineIcon({ children }: { children: ReactElement | ReactElement[] }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={iconStyles}
    >
      {children}
    </svg>
  );
}

/** A speech bubble with a tail, for WhatsApp. */
function WhatsAppIcon() {
  return (
    <OutlineIcon>
      <path d="M3 21l1.7-4.6A8.5 8.5 0 1 1 7.6 19.3Z" />
    </OutlineIcon>
  );
}

/** A rounded square, a lens and a dot, for Instagram. */
function InstagramIcon() {
  return (
    <OutlineIcon>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.5 6.5h.01" />
    </OutlineIcon>
  );
}

/** A lowercase "f", for Facebook. */
function FacebookIcon() {
  return (
    <OutlineIcon>
      <path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V10H6.5v3.5H9V21h3.5v-7.5H15l.5-3.5h-3V7a1 1 0 0 1 1-1H15Z" />
    </OutlineIcon>
  );
}

/** A music note, for TikTok. */
function TikTokIcon() {
  return (
    <OutlineIcon>
      <path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5" />
      <path d="M14 3a4.5 4.5 0 0 0 4.5 4.5" />
    </OutlineIcon>
  );
}

/** Each platform's icon and the name screen readers hear. */
const platforms: Record<SocialPlatform, { icon: () => ReactElement; label: string }> = {
  whatsapp: { icon: WhatsAppIcon, label: "Dwadie on WhatsApp" },
  instagram: { icon: InstagramIcon, label: "Dwadie on Instagram" },
  facebook: { icon: FacebookIcon, label: "Dwadie on Facebook" },
  tiktok: { icon: TikTokIcon, label: "Dwadie on TikTok" },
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
        const platform = platforms[link.platform];
        const Icon = platform.icon;
        return (
          <li key={link.platform}>
            <a href={link.href} aria-label={platform.label} className={linkStyles}>
              <Icon />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
