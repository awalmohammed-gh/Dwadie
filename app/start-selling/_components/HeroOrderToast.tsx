import { MessageCircle } from "lucide-react";
import { formatCedis } from "@/lib/format-price";
import { sampleOrder, sampleOrderTotal } from "@/lib/sample-store";

// The hero's front-right picture (3.37): a WhatsApp notification for a new
// order. Server Component, a drawing only: the hero mockup hides the whole
// drawing from screen readers (aria-hidden), so nothing here is read out.
// Where it sits and how wide it is come from HeroProductMockup through className.

type HeroOrderToastProps = {
  /** For layout only (position and width), from HeroProductMockup. */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// The card: white, rounded, thin border, the phone shadow.
const toastStyles = "rounded-xl border border-border bg-surface p-3.5 shadow-phone";

// Top row: WhatsApp's icon and name on the left, "Now" on the right.
const topRowStyles = "flex items-center justify-between";
const appNameGroupStyles = "flex items-center gap-1.5";
const appIconStyles =
  "inline-flex size-4 items-center justify-center rounded-xs bg-whatsapp text-surface";
const appNameStyles = "text-[10px] font-semibold text-muted-foreground";
const timeStyles = "text-[9.5px] text-muted-foreground";

// The notification's title and its lines.
const titleStyles = "mt-1.5 font-heading text-xs font-bold text-foreground";
const linesStyles = "mt-1 space-y-0.5 text-[11px] leading-snug text-foreground/85";
const totalStyles = "font-bold text-foreground";
const messageStyles = "text-[10.5px] text-muted-foreground";

export function HeroOrderToast({ className }: HeroOrderToastProps) {
  const toastClasses = [toastStyles, className].filter(Boolean).join(" ");

  return (
    <div className={toastClasses}>
      <div className={topRowStyles}>
        <div className={appNameGroupStyles}>
          <span className={appIconStyles}>
            <MessageCircle className="size-2.5 fill-current" />
          </span>
          <span className={appNameStyles}>WhatsApp</span>
        </div>
        <span className={timeStyles}>Now</span>
      </div>

      {/* The order comes from a customer, through the seller's store (HFT4). */}
      <p className={titleStyles}>New order from your store</p>

      {/* The example order (lib/sample-store.ts): one line per product,
          the calculated total, and the customer's message. */}
      <div className={linesStyles}>
        {sampleOrder.lines.map((line) => (
          <p key={line.product.name}>
            {line.quantity}x {line.product.name}
          </p>
        ))}
        <p className={totalStyles}>Total: {formatCedis(sampleOrderTotal)}</p>
        <p className={messageStyles}>&ldquo;{sampleOrder.message}&rdquo;</p>
      </div>
    </div>
  );
}
