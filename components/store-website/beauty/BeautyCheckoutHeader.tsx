import { WhatsAppIcon } from "@/app/_components/WhatsAppIcon";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { BeautyBrand } from "@/components/store-website/beauty/BeautyBrand";
import type { StorefrontStore } from "@/lib/types";

// The top of a Beauty store's checkout (17.35): the store's name and a way to
// ask for help. No search or menu, so nothing pulls the shopper away from the
// order. The way back stands above the page's heading.
//
// Server Component: no client state.

type BeautyCheckoutHeaderProps = {
  store: StorefrontStore;
  whatsAppHref?: string;
};

// ── Styles ───────────────────────────────────────────────────

const barStyles = "border-b border-store-primary/12 bg-store-page";
const rowStyles = "flex h-16 items-center justify-between gap-4 lg:h-22";
const helpStyles =
  "inline-flex min-h-11 shrink-0 items-center gap-2 rounded-sm text-[15px] font-medium " +
  "text-store-primary underline-offset-[6px] hover:underline";

export function BeautyCheckoutHeader({ store, whatsAppHref }: BeautyCheckoutHeaderProps) {
  return (
    <header className={barStyles}>
      <StoreContainer>
        <div className={rowStyles}>
          <BeautyBrand store={store} place="header" />
          {whatsAppHref !== undefined && (
            <a href={whatsAppHref} target="_blank" rel="noopener noreferrer" className={helpStyles}>
              <WhatsAppIcon className="size-5" />
              Need help?
              <span className="sr-only"> (opens WhatsApp in a new tab)</span>
            </a>
          )}
        </div>
      </StoreContainer>
    </header>
  );
}
