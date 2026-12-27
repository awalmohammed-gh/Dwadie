import Link from "next/link";
import { Avatar } from "@/components/ui/Avatar";
import { storefrontHref } from "@/lib/storefront";
import type { StorefrontStore } from "@/lib/types";

// The store's logo and name at the top and bottom of a Beauty store (17.35),
// linking to its homepage. Without a logo, a small sprig stands in a blush
// circle.
//
// Server Component: no client state.

type BeautyBrandProps = {
  store: StorefrontStore;
  /** "footer" is for the dark footer. */
  place: "header" | "footer";
};

// ── Styles ───────────────────────────────────────────────────

const linkStyles = "inline-flex min-h-11 min-w-0 items-center gap-2.5 rounded-sm pr-1 lg:gap-3";

const markStyles =
  "grid size-9 shrink-0 place-items-center rounded-full lg:size-11 [&_svg]:size-5.5 lg:[&_svg]:size-6.5";
const markColours = {
  header: "bg-store-band text-store-primary max-[359px]:hidden",
  footer: "bg-surface/12 text-surface",
};

const nameStyles =
  "font-heading text-xl leading-tight font-semibold tracking-[-0.02em] wrap-break-word " +
  "max-sm:line-clamp-2 sm:text-2xl lg:text-[1.75rem]";
const nameColours = { header: "text-store-primary", footer: "text-surface" };

export function BeautyBrand({ store, place }: BeautyBrandProps) {
  return (
    <Link href={storefrontHref(store)} className={linkStyles}>
      {store.logoSrc !== undefined ? (
        <Avatar name={store.name} src={store.logoSrc} size="md" decorative />
      ) : (
        <span aria-hidden="true" className={`${markStyles} ${markColours[place]}`}>
          <Sprig />
        </span>
      )}
      <span className={`${nameStyles} ${nameColours[place]}`}>{store.name}</span>
    </Link>
  );
}

/** A stem with two pairs of leaves and a bud. */
function Sprig() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 21.5V8.5" />
      <path d="M12 8.5c-2-1.9-2-4.4 0-6.5 2 2.1 2 4.6 0 6.5Z" />
      <path d="M12 13.5c-3.4.1-5.2-1.6-5.4-4.7 3.3 0 5.2 1.7 5.4 4.7Zm0 0c3.4.1 5.2-1.6 5.4-4.7-3.3 0-5.2 1.7-5.4 4.7Z" />
      <path d="M12 19c-3.8.1-5.9-1.7-6.1-5 3.7 0 5.9 1.8 6.1 5Zm0 0c3.8.1 5.9-1.7 6.1-5-3.7 0-5.9 1.8-6.1 5Z" />
    </svg>
  );
}
