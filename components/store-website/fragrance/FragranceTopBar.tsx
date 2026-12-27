import { WhatsAppIcon } from "@/app/_components/WhatsAppIcon";
import { StoreContainer } from "@/components/store-website/StoreContainer";

// The thin bar at the very top of a Fragrance store: "Order via WhatsApp",
// then the vendor's message, a line between them.
//
// Server Component: no client state.

type FragranceTopBarProps = {
  message?: string;
  whatsAppHref?: string;
};

// ── Styles ───────────────────────────────────────────────────

const barStyles =
  "border-b border-surface/12 bg-store-primary text-surface [&_a:focus-visible]:outline-surface";
const rowStyles =
  "flex min-h-10 items-center gap-4 text-[13px] leading-5 sm:justify-center sm:gap-5";
const linkStyles =
  "inline-flex min-h-10 shrink-0 items-center gap-2 font-semibold underline-offset-4 hover:underline";
const messageStyles = "min-w-0 py-2 text-surface/85";
const dividedStyles = "border-l border-surface/25 pl-4 sm:pl-5";

export function FragranceTopBar({ message, whatsAppHref }: FragranceTopBarProps) {
  if (message === undefined && whatsAppHref === undefined) {
    return null;
  }

  return (
    <div className={barStyles}>
      <StoreContainer>
        <div className={rowStyles}>
          {whatsAppHref !== undefined && (
            <a href={whatsAppHref} target="_blank" rel="noopener noreferrer" className={linkStyles}>
              <WhatsAppIcon className="size-4.5" />
              <span>
                <span className="max-sm:hidden">Order via </span>WhatsApp
              </span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
          {message !== undefined && (
            <p
              className={
                whatsAppHref === undefined ? messageStyles : `${messageStyles} ${dividedStyles}`
              }
            >
              {message}
            </p>
          )}
        </div>
      </StoreContainer>
    </div>
  );
}
