import { ArrowRight, MessageCircle } from "lucide-react";

// Fills the places left in the last row of a Tech shop's cards (17.58): an
// invitation to ask for something that isn't listed. The whole panel is the link.
//
// No state: a plain link.

type TechAskPanelProps = {
  /** The link that opens a WhatsApp chat with the store. */
  whatsAppHref: string;
};

// ── Styles ───────────────────────────────────────────────────

const panelStyles =
  "group flex h-full flex-col items-center justify-center rounded-lg border border-dashed " +
  "border-foreground/25 bg-store-band p-4 text-center transition-colors duration-150 " +
  "hover:border-store-action sm:p-8";
const iconStyles =
  "grid size-12 place-items-center rounded-xl bg-store-primary text-surface sm:size-14";
const questionStyles =
  "mt-4 font-heading text-lg leading-6 font-bold text-balance sm:mt-5 sm:text-2xl sm:leading-8";
const hintStyles =
  "mt-2 max-w-xs text-[15px] leading-6 text-muted-foreground max-sm:hidden";
const askStyles =
  "mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-store-action " +
  "underline-offset-4 group-hover:underline sm:mt-5 sm:text-[15px]";
const arrowStyles =
  "size-4 transition-transform duration-150 group-hover:translate-x-0.5 max-sm:hidden";

export function TechAskPanel({ whatsAppHref }: TechAskPanelProps) {
  return (
    <a href={whatsAppHref} target="_blank" rel="noopener noreferrer" className={panelStyles}>
      <span className={iconStyles}>
        <MessageCircle aria-hidden="true" className="size-6" />
      </span>
      <span className={questionStyles}>Looking for something else?</span>
      <span className={hintStyles}>Tell the shop the model or details you need.</span>
      <span className={askStyles}>
        Ask on WhatsApp
        <ArrowRight aria-hidden="true" className={arrowStyles} />
      </span>
      <span className="sr-only"> (opens WhatsApp in a new tab)</span>
    </a>
  );
}
