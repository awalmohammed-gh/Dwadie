import { SocialPlatformIcon } from "@/components/ui/SocialPlatformIcon";

// The cart's main action (11.19): a 52px WhatsApp green link, full width,
// with dark green text (5.92 to 1, SV7) and the WhatsApp icon. It opens
// WhatsApp in a new tab with the order typed in, for the shopper to send.
// Opening it doesn't place the order (CA5), so it says "Send", not "Place".
//
// A link, not a button: it goes to WhatsApp. When the store's number
// can't be used there is no link to make, so a short note shows instead.
//
// Server Component: no state.

type WhatsAppCheckoutButtonProps = {
  /** The wa.me link with the order (buildWhatsAppUrl in lib/whatsapp.ts).
      Undefined when the store's number can't be used. */
  href: string | undefined;
  /** The store's name, for the note when there is no link. */
  storeName: string;
  /** The words on the button. Defaults to "Send order on WhatsApp". */
  children?: string;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// 52px tall, full width, WhatsApp green with dark green 16px semibold text,
// 10px corners; a little lighter on hover or press.
const buttonStyles =
  "inline-flex h-13 w-full items-center justify-center gap-2.5 rounded-control px-5 " +
  "bg-whatsapp text-base font-semibold text-on-whatsapp transition-colors duration-150 " +
  "hover:bg-whatsapp/85 active:bg-whatsapp/85";

// 22px icon.
const iconStyles = "size-5.5 shrink-0";

// The note when there is no number: 14px amber-brown in a pale amber box.
const noNumberStyles =
  "rounded-control bg-warning-soft px-4 py-3 text-sm text-warning-strong";

export function WhatsAppCheckoutButton({
  href,
  storeName,
  children = "Send order on WhatsApp",
  className,
}: WhatsAppCheckoutButtonProps) {
  if (href === undefined) {
    let noteClasses = noNumberStyles;
    if (className !== undefined) {
      noteClasses = `${noNumberStyles} ${className}`;
    }
    return (
      <p className={noteClasses}>
        {storeName} hasn&apos;t added a WhatsApp number yet, so orders can&apos;t be
        sent from here.
      </p>
    );
  }

  let buttonClasses = buttonStyles;
  if (className !== undefined) {
    buttonClasses = `${buttonStyles} ${className}`;
  }

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={buttonClasses}>
      <SocialPlatformIcon platform="whatsapp" className={iconStyles} />
      {children}
      <span className="sr-only"> (opens WhatsApp in a new tab)</span>
    </a>
  );
}
