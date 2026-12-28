import { StoreContainer } from "@/components/store-website/StoreContainer";
import { WhatsAppIcon } from "@/app/_components/WhatsAppIcon";

// The thin dark bar at the very top of a Boutique store: the vendor's message
// on the left and "Order on WhatsApp" on the right.
//
// A message written with a "|" in it is shown in two parts with a thin line
// between them. On phones the second part goes under the first.
//
// Server Component: no client state.

type BoutiqueTopBarProps = {
  message?: string;
  whatsAppHref?: string;
};

// ── Styles ───────────────────────────────────────────────────

const barStyles = "bg-store-primary text-surface [&_a:focus-visible]:outline-surface";
const rowStyles =
  "flex min-h-9 items-center justify-between gap-5 text-[13px] leading-5 lg:min-h-10";
const messageStyles =
  "flex flex-wrap items-center gap-x-4 py-2 max-sm:w-full max-sm:flex-col max-sm:text-center";
const laterPartStyles = "sm:border-l sm:border-surface/40 sm:pl-4";
// Phones have the same link in the menu and lower on the page.
const linkStyles =
  "ml-auto inline-flex min-h-10 shrink-0 items-center gap-2 font-medium underline-offset-4 " +
  "hover:underline max-sm:hidden";

export function BoutiqueTopBar({ message, whatsAppHref }: BoutiqueTopBarProps) {
  const parts = (message ?? "")
    .split("|")
    .map((part) => part.trim())
    .filter((part) => part !== "");

  if (parts.length === 0 && whatsAppHref === undefined) {
    return null;
  }

  return (
    // Without a message, only the link is left, and phones hide it.
    <div className={parts.length === 0 ? `${barStyles} max-sm:hidden` : barStyles}>
      <StoreContainer>
        <div className={rowStyles}>
          {parts.length > 0 && (
            <p className={messageStyles}>
              {parts.map((part, index) => (
                <span key={index} className={index === 0 ? undefined : laterPartStyles}>
                  {part}
                </span>
              ))}
            </p>
          )}

          {whatsAppHref !== undefined && (
            <a href={whatsAppHref} target="_blank" rel="noopener noreferrer" className={linkStyles}>
              <WhatsAppIcon className="size-4.5" />
              Order on WhatsApp
              <span className="sr-only"> (opens WhatsApp in a new tab)</span>
            </a>
          )}
        </div>
      </StoreContainer>
    </div>
  );
}
