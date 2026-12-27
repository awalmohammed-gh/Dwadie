import { WhatsAppIcon } from "@/app/_components/WhatsAppIcon";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { FreshBrand } from "@/components/store-website/fresh/FreshBrand";
import type { StorefrontStore } from "@/lib/types";

// The top of a Fresh store's checkout (17.41): the store's name and a way to
// ask a question. No search or menu, so nothing pulls the shopper away from
// the order.
//
// Server Component: no client state.

type FreshCheckoutHeaderProps = {
  store: StorefrontStore;
  whatsAppHref?: string;
};

const questionStyles =
  "inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-store-band px-4 text-sm font-semibold " +
  "text-store-primary hover:bg-store-primary hover:text-surface";

export function FreshCheckoutHeader({ store, whatsAppHref }: FreshCheckoutHeaderProps) {
  return (
    <header className="border-b border-border bg-surface">
      <StoreContainer>
        <div className="flex h-16 items-center justify-between gap-3 lg:h-20">
          <FreshBrand store={store} />
          {whatsAppHref !== undefined && (
            <a href={whatsAppHref} target="_blank" rel="noopener noreferrer" className={questionStyles}>
              <WhatsAppIcon className="size-4.5" />
              <span>
                Ask<span className="max-sm:sr-only"> a question</span>
                <span className="sr-only"> (opens WhatsApp in a new tab)</span>
              </span>
            </a>
          )}
        </div>
      </StoreContainer>
    </header>
  );
}
