import Link from "next/link";
import { ShoppingBasket } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { storefrontHref } from "@/lib/storefront";
import type { StorefrontStore } from "@/lib/types";

// A Fresh store's logo and name, which lead to its homepage: in the header of
// every page, and in the checkout's shorter one (17.41). Without a logo, a
// green and orange basket stands in for it.
//
// Server Component: no client state.

type FreshBrandProps = {
  store: StorefrontStore;
  /** Short words under the name, from 1280px. */
  tagline?: string;
};

// ── Styles ───────────────────────────────────────────────────

const linkStyles = "inline-flex min-h-11 min-w-0 items-center gap-2.5 rounded-control pr-1";

const basketStyles =
  "flex size-10 shrink-0 items-center justify-center rounded-xl " +
  "bg-store-band text-store-primary ring-1 ring-store-primary/15";

const nameStyles =
  "max-sm:line-clamp-2 max-sm:leading-tight sm:truncate font-heading text-lg font-extrabold tracking-tight sm:leading-tight " +
  "text-store-primary sm:text-xl lg:text-[22px]";

const taglineStyles =
  "hidden max-w-48 truncate text-[11px] leading-4 text-muted-foreground xl:block";

/** The name, its last word in orange when it has more than one. */
function FreshWordmark({ name }: { name: string }) {
  const words = name.trim().split(/\s+/);
  if (words.length <= 1) {
    return <span className={nameStyles}>{name}</span>;
  }
  const lastWord = words[words.length - 1];
  const firstWords = words.slice(0, -1).join(" ");

  return (
    <span className={nameStyles}>
      {firstWords} <span className="text-[#CE5F14]">{lastWord}</span>
    </span>
  );
}

export function FreshBrand({ store, tagline }: FreshBrandProps) {
  return (
    <Link href={storefrontHref(store)} className={linkStyles}>
      {store.logoSrc !== undefined ? (
        <Avatar name={store.name} src={store.logoSrc} size="md" decorative />
      ) : (
        <span aria-hidden="true" className={basketStyles}>
          <ShoppingBasket className="size-5 text-[#CE5F14]" />
        </span>
      )}
      <span className="flex min-w-0 flex-col">
        <FreshWordmark name={store.name} />
        {tagline !== undefined && <span className={taglineStyles}>{tagline}</span>}
      </span>
    </Link>
  );
}
