// The four app icons in the share card (3.40, TST5): WhatsApp, Instagram,
// TikTok and Facebook. Server Component. They're pictures, not links, so
// they're hidden from screen readers, and a hidden sentence says the same
// thing in words. A visible "Works on" sits before them (3.51, SLR5).

type ShareAppIconsProps = {
  /** For layout only (margins), from the share card. */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// The icons in a row, 10px apart.
const rowStyles = "flex items-center gap-2.5";
// "Works on" before the icons (3.51, SLR5), so they read as a statement and
// not as buttons. Small and grey (5.57:1 on white), 4px extra space after
// it. Inside the hidden row, so screen readers hear only the sentence above.
const worksOnStyles = "mr-1 text-xs font-medium text-muted-foreground";

// Every icon: a 32px box with a white logo centred in it and a tiny shadow.
const iconBoxStyles = "inline-flex size-8 items-center justify-center text-surface shadow-2xs";
// Each app's box: its own colour; Facebook's is round, the others have
// rounded corners.
const whatsappBoxStyles = `${iconBoxStyles} rounded-lg bg-whatsapp`;
const instagramBoxStyles = `${iconBoxStyles} rounded-lg bg-instagram`;
const tiktokBoxStyles = `${iconBoxStyles} rounded-lg bg-foreground`;
const facebookBoxStyles = `${iconBoxStyles} rounded-full bg-facebook`;

// The logos: 18px filled shapes; TikTok's is 16px; Instagram's is an outline.
const filledLogoStyles = "size-4.5 fill-current";
const tiktokLogoStyles = "size-4 fill-current";
const outlineLogoStyles = "size-4.5 fill-none stroke-current stroke-[2]";
// Instagram's small dot, top right: filled, no outline.
const instagramDotStyles = "fill-current stroke-none";

export function ShareAppIcons({ className }: ShareAppIconsProps) {
  return (
    <div className={className}>
      <p className="sr-only">Share it on WhatsApp, Instagram, TikTok and Facebook.</p>

      <div aria-hidden="true" className={rowStyles}>
        <span className={worksOnStyles}>Works on</span>
        <span className={whatsappBoxStyles}>
          <svg viewBox="0 0 24 24" className={filledLogoStyles}>
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.78 14.05c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.83-.11-.42-.14-.97-.32-1.67-.62-2.94-1.27-4.86-4.23-5.01-4.43-.15-.2-1.2-1.59-1.2-3.04 0-1.45.76-2.16 1.03-2.46.27-.29.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.84 2.04.91 2.19.07.15.12.32.02.52-.1.2-.15.32-.3.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.29.76 1.26 1.64 2.04 1.13 1 2.08 1.31 2.38 1.46.29.15.47.12.64-.07.17-.2.74-.86.94-1.15.2-.29.39-.25.66-.15.27.1 1.72.81 2.02.96.29.15.49.22.56.34.08.13.08.73-.16 1.41z" />
          </svg>
        </span>

        <span className={instagramBoxStyles}>
          <svg viewBox="0 0 24 24" className={outlineLogoStyles}>
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="1" className={instagramDotStyles} />
          </svg>
        </span>

        <span className={tiktokBoxStyles}>
          <svg viewBox="0 0 24 24" className={tiktokLogoStyles}>
            <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
          </svg>
        </span>

        <span className={facebookBoxStyles}>
          <svg viewBox="0 0 24 24" className={filledLogoStyles}>
            <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z" />
          </svg>
        </span>
      </div>
    </div>
  );
}
