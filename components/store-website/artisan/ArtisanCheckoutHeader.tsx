import Link from "next/link";
import { WhatsAppIcon } from "@/app/_components/WhatsAppIcon";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { Avatar } from "@/components/ui/Avatar";
import { storefrontHref } from "@/lib/storefront";
import type { StorefrontStore } from "@/lib/types";

// The top of an Artisan store's checkout (17.55): the store's name, which leads
// back to the shop, and a way to ask a question. No search or menu, so nothing
// pulls the shopper away from the order.
//
// Server Component: no client state.

type ArtisanCheckoutHeaderProps = {
  store: StorefrontStore;
  whatsAppHref?: string;
};

// ── Styles ───────────────────────────────────────────────────

const rowStyles = "flex h-16 items-center justify-between gap-5 lg:h-18";
const brandStyles = "inline-flex min-h-11 min-w-0 items-center gap-3 rounded-sm";
const nameStyles = "truncate font-heading text-[22px] font-semibold text-store-primary lg:text-[26px]";
const askStyles =
  "inline-flex min-h-11 shrink-0 items-center gap-2 text-[15px] font-medium text-foreground " +
  "underline-offset-4 transition-colors duration-150 hover:text-store-action hover:underline";

export function ArtisanCheckoutHeader({ store, whatsAppHref }: ArtisanCheckoutHeaderProps) {
  return (
    <header className="border-b border-foreground/10 bg-store-page">
      <StoreContainer>
        <div className={rowStyles}>
          <Link href={storefrontHref(store)} className={brandStyles}>
            {store.logoSrc !== undefined && (
              <Avatar name={store.name} src={store.logoSrc} size="md" decorative />
            )}
            <span className={nameStyles}>{store.name}</span>
          </Link>

          {whatsAppHref !== undefined && (
            <a href={whatsAppHref} target="_blank" rel="noopener noreferrer" className={askStyles}>
              <WhatsAppIcon className="size-4.5 shrink-0" />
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
