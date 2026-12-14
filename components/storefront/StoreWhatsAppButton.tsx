import { SocialPlatformIcon } from "@/components/ui/SocialPlatformIcon";

// "Chat on WhatsApp" on a store page (10.10, SV7): opens WhatsApp with a
// chat to the store and a first message already written.
//
// WhatsApp's own green (the whatsapp colour token) with dark green text:
// 5.9 : 1, which passes. White text on it would be 2.0 : 1, which fails,
// so the brief asks for dark text. 48px tall.
//
// Server Component: no state. A plain link: it goes to another website.

type StoreWhatsAppButtonProps = {
  /** The wa.me link, from buildWhatsAppUrl() in lib/whatsapp.ts. */
  href: string;
  /** The words on the button. Defaults to "Chat on WhatsApp". */
  children?: string;
  /** For layout only (outer spacing, width). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// 48px tall, 20px sides, 10px corners, WhatsApp green with dark green 15px
// semibold text and a 20px icon 8px before it. Slightly lighter on hover.
const buttonStyles =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-control px-5 " +
  "bg-whatsapp text-[15px] font-semibold text-on-whatsapp " +
  "transition-colors duration-150 hover:bg-whatsapp/85";

const iconStyles = "size-5 shrink-0";

export function StoreWhatsAppButton({
  href,
  children = "Chat on WhatsApp",
  className,
}: StoreWhatsAppButtonProps) {
  let buttonClasses = buttonStyles;
  if (className) {
    buttonClasses = `${buttonStyles} ${className}`;
  }

  // Opens in a new tab, with a hidden note so screen reader users know.
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={buttonClasses}
    >
      <SocialPlatformIcon platform="whatsapp" className={iconStyles} />
      {children}
      <span className="sr-only"> (opens WhatsApp in a new tab)</span>
    </a>
  );
}
