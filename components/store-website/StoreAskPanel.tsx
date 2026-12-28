import { ArrowRight } from "lucide-react";

// Fills the rest of a homepage's product row when a store has only one or two
// products (17.37), so the row looks finished: an invitation to ask for
// something else on WhatsApp. The whole panel is the link.
//
// Server Component: no state.

type StoreAskPanelProps = {
  /** The link that opens a WhatsApp chat with the store. */
  whatsAppHref: string;
  /** "tint" is a pale tint of the store's colour. "band" is the page's own
      deeper shade, for Artisan (17.59) and Fresh (17.61). */
  colour?: "tint" | "band";
};

// The words sit at the bottom left, as on a shop sign. On a phone the panel is
// at least 160px tall when it has a row of its own.
const panelStyles =
  "group flex h-full min-h-40 flex-col justify-end gap-3 rounded-xl p-4 " +
  "text-store-primary sm:p-6 lg:p-8";
const colourStyles = { tint: "bg-store-primary-soft", band: "bg-store-band" };
const questionStyles =
  "max-w-72 font-heading text-lg leading-tight font-semibold text-balance sm:text-2xl lg:text-3xl";
const askStyles = "text-sm font-semibold underline-offset-4 group-hover:underline";
// Narrow panels have no room for the arrow beside the words.
const arrowStyles =
  "ml-1.5 inline size-4 align-[-3px] transition-transform duration-150 " +
  "group-hover:translate-x-0.5 max-sm:hidden";

export function StoreAskPanel({ whatsAppHref, colour = "tint" }: StoreAskPanelProps) {
  return (
    <a
      href={whatsAppHref}
      target="_blank"
      rel="noopener noreferrer"
      className={`${panelStyles} ${colourStyles[colour]}`}
    >
      <span className={questionStyles}>Looking for something else?</span>
      <span className={askStyles}>
        Ask on WhatsApp
        <ArrowRight aria-hidden="true" className={arrowStyles} />
      </span>
      <span className="sr-only"> (opens WhatsApp in a new tab)</span>
    </a>
  );
}
