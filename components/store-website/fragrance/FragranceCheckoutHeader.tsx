import { WhatsAppIcon } from "@/app/_components/WhatsAppIcon";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { FragranceBrand } from "@/components/store-website/fragrance/FragranceBrand";
import type { StorefrontStore } from "@/lib/types";

// The slim dark top of a Fragrance store's checkout: the store's name and a way
// to ask for help. No search or menu, so nothing pulls the shopper away from
// the order.
//
// Server Component: no client state.

type FragranceCheckoutHeaderProps = {
  store: StorefrontStore;
  whatsAppHref?: string;
};

// ── Styles ───────────────────────────────────────────────────

const barStyles = "border-b border-surface/12 bg-store-primary text-surface";
const rowStyles = "flex h-16 items-center justify-between gap-4 lg:h-20";
const helpStyles =
  "inline-flex min-h-11 shrink-0 items-center gap-2 rounded-sm text-[15px] font-medium " +
  "underline-offset-[6px] hover:underline focus-visible:outline-surface";

export function FragranceCheckoutHeader({ store, whatsAppHref }: FragranceCheckoutHeaderProps) {
  return (
    <header className={barStyles}>
      <StoreContainer>
        <div className={rowStyles}>
          <FragranceBrand store={store} />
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
