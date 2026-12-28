import Link from "next/link";
import { Avatar } from "@/components/ui/Avatar";
import { storefrontHref } from "@/lib/storefront";
import type { StorefrontStore } from "@/lib/types";

// The store's logo and name at the top and bottom of a Tech store (17.34),
// linking to its homepage. Without a logo, its first letter stands in a
// rounded square of the store's colour. The last word of a longer name has a
// colour of its own.
//
// The whole name always shows (19.1): a long one has smaller letters and
// continues on the next line. A name has 60 letters at most.
//
// Server Component: no client state.

type TechBrandProps = {
  store: StorefrontStore;
  /** "footer" is for the dark footer. */
  place: "header" | "footer";
};

// ── Styles ───────────────────────────────────────────────────

const linkStyles = "inline-flex min-h-11 min-w-0 items-center gap-2.5 rounded-control pr-1";

// The letter gives way to the name on the narrowest phones.
const markStyles =
  "flex size-9 shrink-0 items-center justify-center rounded-[9px] font-heading text-xl " +
  "leading-none font-extrabold lg:size-10";
const markColours = {
  header: "bg-store-action text-surface max-[359px]:hidden",
  footer: "bg-surface text-store-action",
};

const nameStyles =
  "min-w-0 font-heading leading-tight font-extrabold tracking-[-0.03em] wrap-anywhere";
const nameSizes = {
  short: "text-lg sm:text-xl lg:text-[1.5rem]",
  medium: "text-base sm:text-lg",
  long: "text-sm sm:text-base",
};
const nameColours = { header: "text-store-primary", footer: "text-surface" };
// The store's colour, mixed with white so it reads on the dark footer.
const footerAccent = "text-[color-mix(in_srgb,var(--color-store-action)_32%,white)]";
const lastWordColours = { header: "text-store-action", footer: footerAccent };

function nameSize(name: string): string {
  if (name.length <= 18) {
    return nameSizes.short;
  }
  return name.length <= 32 ? nameSizes.medium : nameSizes.long;
}

export function TechBrand({ store, place }: TechBrandProps) {
  const name = store.name.trim();
  const words = name.split(/\s+/);
  const lastWord = words[words.length - 1];
  const otherWords = words.slice(0, -1).join(" ");

  return (
    <Link href={storefrontHref(store)} className={linkStyles}>
      {store.logoSrc !== undefined ? (
        <Avatar name={name} src={store.logoSrc} size="md" decorative />
      ) : (
        <span aria-hidden="true" className={`${markStyles} ${markColours[place]}`}>
          {name.charAt(0).toUpperCase()}
        </span>
      )}

      <span className={`${nameStyles} ${nameSize(name)} ${nameColours[place]}`}>
        {otherWords === "" ? (
          name
        ) : (
          <>
            {otherWords} <span className={lastWordColours[place]}>{lastWord}</span>
          </>
        )}
      </span>
    </Link>
  );
}
