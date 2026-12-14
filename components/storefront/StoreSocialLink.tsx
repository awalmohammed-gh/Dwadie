import { SocialPlatformIcon } from "@/components/ui/SocialPlatformIcon";
import type { SocialLink, SocialPlatform } from "@/lib/types";

// One of the store's own social accounts in its footer (10.26, SV12): a
// 40px round icon link that opens the account in a new tab. Screen readers
// hear the store and the platform: "Ama's Fashion on Instagram".
//
// Only real accounts belong in a store's links (3.30): with none, the
// footer shows none.
//
// Server Component: no state. A plain link: it goes to another website.

type StoreSocialLinkProps = {
  link: SocialLink;
  /** The store's name, for what screen readers hear. */
  storeName: string;
  /** For layout only (outer spacing). */
  className?: string;
};

// Each platform's name as screen readers say it.
const platformNames: Record<SocialPlatform, string> = {
  whatsapp: "WhatsApp",
  instagram: "Instagram",
  facebook: "Facebook",
  tiktok: "TikTok",
};

// ── Styles ───────────────────────────────────────────────────

// A 40px circle with a light grey edge and a dark green icon; pale green
// on hover. On the footer's light grey background.
const linkStyles =
  "inline-flex size-10 items-center justify-center rounded-full border border-border " +
  "bg-surface text-primary transition-colors duration-150 hover:bg-primary-soft";

// 20px icon.
const iconStyles = "size-5";

export function StoreSocialLink({ link, storeName, className }: StoreSocialLinkProps) {
  let linkClasses = linkStyles;
  if (className) {
    linkClasses = `${linkStyles} ${className}`;
  }

  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${storeName} on ${platformNames[link.platform]} (opens in a new tab)`}
      className={linkClasses}
    >
      <SocialPlatformIcon platform={link.platform} className={iconStyles} />
    </a>
  );
}
