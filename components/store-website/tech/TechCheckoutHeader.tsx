import { WhatsAppIcon } from "@/app/_components/WhatsAppIcon";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { TechBrand } from "@/components/store-website/tech/TechBrand";
import type { StorefrontStore } from "@/lib/types";

// The top of a Tech store's checkout (17.46): the store's name and a way to
// ask a question. No search or menu, so nothing pulls the shopper away from
// the order.
//
// Server Component: no client state.

type TechCheckoutHeaderProps = {
  store: StorefrontStore;
  whatsAppHref?: string;
};

const questionStyles =
  "inline-flex min-h-11 shrink-0 items-center gap-2 rounded-control border border-border px-3.5 text-sm " +
  "font-semibold text-store-primary hover:border-store-action hover:text-store-action";

export function TechCheckoutHeader({ store, whatsAppHref }: TechCheckoutHeaderProps) {
  return (
    <header className="border-b border-border bg-surface">
      <StoreContainer>
        <div className="flex min-h-16 items-center justify-between gap-3 py-1 lg:min-h-20">
          <TechBrand store={store} place="header" />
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
