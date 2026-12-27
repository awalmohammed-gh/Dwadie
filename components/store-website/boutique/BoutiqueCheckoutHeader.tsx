import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { WhatsAppIcon } from "@/app/_components/WhatsAppIcon";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { Avatar } from "@/components/ui/Avatar";
import { storefrontHref } from "@/lib/storefront";
import { storeShopHref } from "@/lib/store-website";
import type { StorefrontStore } from "@/lib/types";

// The top of a Boutique store's checkout (17.54): a way back to the shop, the
// store's name in the middle like a shop sign, and a way to ask a question.
// No search or menu, so nothing pulls the shopper away from the order.
//
// Server Component: no client state.

type BoutiqueCheckoutHeaderProps = {
  store: StorefrontStore;
  whatsAppHref?: string;
};

// ── Styles ───────────────────────────────────────────────────

// The two sides are equally wide, so the name stands exactly in the middle.
const rowStyles =
  "grid h-16 grid-cols-[3.75rem_minmax(0,1fr)_3.75rem] items-center gap-2 " +
  "sm:grid-cols-[1fr_auto_1fr] sm:gap-6 lg:h-20";

const sideLinkStyles =
  "inline-flex min-h-11 items-center gap-2 text-sm font-medium text-foreground " +
  "underline-offset-[6px] transition-colors duration-150 hover:text-store-action hover:underline";

const brandStyles = "inline-flex min-h-11 min-w-0 items-center justify-center gap-3 rounded-sm";

// Up to two lines on phones, one line from 640px.
const nameStyles =
  "font-heading font-semibold tracking-[-0.02em] text-store-action " +
  "max-sm:line-clamp-2 max-sm:text-center max-sm:text-xl max-sm:leading-[1.05] " +
  "sm:max-w-96 sm:truncate sm:text-[26px] lg:text-[32px]";

export function BoutiqueCheckoutHeader({ store, whatsAppHref }: BoutiqueCheckoutHeaderProps) {
  return (
    <header className="border-b border-border/80 bg-store-page">
      <StoreContainer>
        <div className={rowStyles}>
          <Link href={storeShopHref(store)} className={`${sideLinkStyles} justify-self-start pr-3`}>
            <ArrowLeft aria-hidden="true" strokeWidth={1.5} className="size-5 shrink-0" />
            <span className="max-sm:sr-only">Back to the shop</span>
          </Link>

          <Link href={storefrontHref(store)} className={brandStyles}>
            {store.logoSrc !== undefined && (
              <Avatar name={store.name} src={store.logoSrc} size="md" decorative />
            )}
            <span className={nameStyles}>{store.name}</span>
          </Link>

          {whatsAppHref !== undefined && (
            <a
              href={whatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              className={`${sideLinkStyles} justify-self-end`}
            >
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
