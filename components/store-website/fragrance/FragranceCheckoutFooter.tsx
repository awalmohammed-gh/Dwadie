import Link from "next/link";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { dwadieWebsiteCredit, storeContactHref, storePolicyHref } from "@/lib/store-website";
import type { StorefrontStore, StoreWebsite } from "@/lib/types";

// The one line under a Fragrance store's checkout (17.50): Dwadie's credit,
// and the two pages a shopper may want before sending an order.
//
// Server Component: only links.

type FragranceCheckoutFooterProps = {
  store: StorefrontStore;
  website: StoreWebsite;
};

const rowStyles =
  "flex flex-wrap items-center justify-between gap-x-8 border-t border-store-primary/25 py-3 lg:py-4";
const linkStyles =
  "inline-flex min-h-11 items-center gap-1 rounded-sm text-[15px] underline-offset-4 hover:underline";

export function FragranceCheckoutFooter({ store, website }: FragranceCheckoutFooterProps) {
  const hasPrivacyPage = website.policies.some((policy) => policy.key === "privacy");

  return (
    <footer>
      <StoreContainer>
        <div className={rowStyles}>
          <Link href={dwadieWebsiteCredit.href} className={linkStyles}>
            Powered by <span className="font-bold">Dwadie</span>
          </Link>
          <div className="flex gap-7">
            {hasPrivacyPage && (
              <Link href={storePolicyHref(store, "privacy")} className={linkStyles}>
                Privacy
              </Link>
            )}
            <Link href={storeContactHref(store)} className={linkStyles}>
              Help
            </Link>
          </div>
        </div>
      </StoreContainer>
    </footer>
  );
}
