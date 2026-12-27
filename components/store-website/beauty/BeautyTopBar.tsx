import { WhatsAppIcon } from "@/app/_components/WhatsAppIcon";
import { StoreContainer } from "@/components/store-website/StoreContainer";

// The thin bar at the very top of a Beauty store (17.35): the vendor's
// message on the left and "Order on WhatsApp" on the right.
//
// Server Component: no client state.

type BeautyTopBarProps = {
  message?: string;
  whatsAppHref?: string;
};

// ── Styles ───────────────────────────────────────────────────

const barStyles = "bg-store-primary text-surface [&_a:focus-visible]:outline-surface";
const rowStyles = "flex min-h-10 items-center justify-between gap-5 text-[13px] leading-5";
const linkStyles =
  "ml-auto inline-flex min-h-10 shrink-0 items-center gap-2 font-medium underline-offset-4 " +
  "hover:underline";

export function BeautyTopBar({ message, whatsAppHref }: BeautyTopBarProps) {
  if (message === undefined && whatsAppHref === undefined) {
    return null;
  }

  return (
    <div className={barStyles}>
      <StoreContainer>
        <div className={rowStyles}>
          {message !== undefined && <p className="min-w-0 py-2">{message}</p>}

          {whatsAppHref !== undefined && (
            <a href={whatsAppHref} target="_blank" rel="noopener noreferrer" className={linkStyles}>
              <WhatsAppIcon className="size-4.5" />
              <span>
                <span className="max-sm:hidden">Order on </span>WhatsApp
              </span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </div>
      </StoreContainer>
    </div>
  );
}
