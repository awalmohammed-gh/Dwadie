// A short note under the WhatsApp button (11.20), 13px grey: what happens
// next. Sending opens WhatsApp; the order is only placed once the vendor
// replies; payment and delivery are arranged with them, not on Dwadie
// (CA5).
//
// Server Component: no state.

type CheckoutDisclaimerProps = {
  /** The store's name, e.g. "Ama's Fashion". */
  storeName: string;
  /** For layout only (outer spacing). */
  className?: string;
};

// 13px grey, comfortable lines.
const noteStyles = "text-[13px] leading-relaxed text-muted-foreground";

export function CheckoutDisclaimer({ storeName, className }: CheckoutDisclaimerProps) {
  let noteClasses = noteStyles;
  if (className !== undefined) {
    noteClasses = `${noteStyles} ${className}`;
  }

  return (
    <p className={noteClasses}>
      This opens WhatsApp with your order written out, ready to send. Your
      order is placed once {storeName} replies to confirm it. You arrange
      payment and delivery with {storeName} directly; Dwadie doesn&apos;t take
      payments.
    </p>
  );
}
