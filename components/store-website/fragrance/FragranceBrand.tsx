import Link from "next/link";
import { Avatar } from "@/components/ui/Avatar";
import { storefrontHref } from "@/lib/storefront";
import type { StorefrontStore } from "@/lib/types";

// The store's name on a Fragrance store's dark header and footer, linking to
// its homepage. Without a logo the name stands alone, as on a perfume box.
//
// Server Component: no client state.

const linkStyles =
  "inline-flex min-h-11 min-w-0 items-center gap-3 rounded-sm text-surface " +
  "focus-visible:outline-surface";
const nameStyles =
  "font-heading text-[1.375rem] leading-tight font-medium tracking-[-0.015em] wrap-break-word " +
  "max-sm:line-clamp-2 sm:text-2xl lg:text-[1.75rem]";

export function FragranceBrand({ store }: { store: StorefrontStore }) {
  return (
    <Link href={storefrontHref(store)} className={linkStyles}>
      {store.logoSrc !== undefined && (
        <Avatar name={store.name} src={store.logoSrc} size="md" decorative />
      )}
      <span className={nameStyles}>{store.name}</span>
    </Link>
  );
}
