import { Info } from "lucide-react";

// What the WhatsApp figure means (14.11): a pale blue note with an
// information icon saying that a checkout attempt is a shopper opening
// WhatsApp with their order, which shows interest, not a completed sale.
// Payment and delivery are agreed in the chat, so Dwadie can't see whether
// the sale happened. It also says the figures are samples for now.
//
// Server Component: no state.

type AnalyticsDisclaimerProps = {
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// Pale blue box, 12px corners, 16px inside; the icon beside the words.
// Dark blue words on pale blue: 5.49 to 1.
const boxStyles = "flex gap-3 rounded-xl bg-info-soft p-4 text-info-strong";
const iconStyles = "mt-0.5 size-5 shrink-0";

// A 14px semibold first line, then 14px text.
const titleStyles = "text-sm font-semibold";
const textStyles = "mt-1 text-sm";

export function AnalyticsDisclaimer({ className }: AnalyticsDisclaimerProps) {
  const boxClasses = [boxStyles, className].filter(Boolean).join(" ");

  return (
    <aside aria-label="About these figures" className={boxClasses}>
      <Info aria-hidden="true" className={iconStyles} />
      <div>
        <p className={titleStyles}>Checkout attempts are not sales</p>
        <p className={textStyles}>
          A WhatsApp checkout attempt is counted when a shopper presses &quot;Send order on
          WhatsApp&quot;. It shows they want to buy, not that they did: you agree payment and
          delivery in your WhatsApp chat, so Dwadie can&apos;t see which orders were completed.
        </p>
        <p className={textStyles}>The figures on this page are sample data for now.</p>
      </div>
    </aside>
  );
}
