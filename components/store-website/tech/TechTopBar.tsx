import { ArrowRight } from "lucide-react";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { techArrowStyles } from "@/components/store-website/tech/techStyles";
import { SocialPlatformIcon } from "@/components/ui/SocialPlatformIcon";

// The thin bar at the very top of a Tech store (17.34): the vendor's message
// on the left and a WhatsApp chat on the right, on the store's main colour.
//
// Server Component: no client state.

type TechTopBarProps = {
  message?: string;
  whatsAppHref?: string;
};

// ── Styles ───────────────────────────────────────────────────

const barStyles = "bg-store-primary text-surface [&_a:focus-visible]:outline-surface";
const rowStyles = "flex min-h-10 items-center gap-4 text-[13px] leading-5 lg:gap-6";
const messageStyles = "flex min-w-0 flex-1 items-center gap-2.5 py-1.5";
const linkStyles =
  "group ml-auto inline-flex min-h-10 shrink-0 items-center gap-1.5 font-semibold " +
  "underline-offset-4 hover:underline sm:border-l sm:border-surface/30 sm:pl-4 lg:pl-6";

export function TechTopBar({ message, whatsAppHref }: TechTopBarProps) {
  if (message === undefined && whatsAppHref === undefined) {
    return null;
  }

  return (
    <div className={barStyles}>
      <StoreContainer>
        <div className={rowStyles}>
          {message !== undefined && (
            <p className={messageStyles}>
              <SocialPlatformIcon platform="whatsapp" className="size-4.5 shrink-0 max-sm:hidden" />
              <span>{message}</span>
            </p>
          )}

          {whatsAppHref !== undefined && (
            <a href={whatsAppHref} target="_blank" rel="noopener noreferrer" className={linkStyles}>
              <span>
                Chat<span className="max-sm:sr-only"> on WhatsApp</span>
              </span>
              <span className="sr-only"> (opens WhatsApp in a new tab)</span>
              <ArrowRight aria-hidden="true" className={techArrowStyles} />
            </a>
          )}
        </div>
      </StoreContainer>
    </div>
  );
}
