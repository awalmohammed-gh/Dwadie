import Link from "next/link";

// The store navbar's links (10.2, SV4): Products, About and Contact, each
// jumping to that part of the store's home page. From a product page they
// lead back to the store page at that part.
//
// Server Component: no state.

type StoreNavigationLinksProps = {
  /** The store's home page, e.g. "/amasfashion". */
  storeHref: string;
  /** For layout only (outer spacing, and hiding on phones). */
  className?: string;
};

// The sections on the store page each link goes to. The ids are set by
// the store page's parts (10.11, 10.14, 10.27).
const storeSections = [
  { label: "Products", sectionId: "products" },
  { label: "About", sectionId: "about" },
  { label: "Contact", sectionId: "contact" },
];

// ── Styles ───────────────────────────────────────────────────

// The links in a row, 4px apart.
const listStyles = "flex items-center gap-1";

// Each link (SV4): 14px medium grey, dark green on hover, in a 44px tall
// tap area with 12px sides and the global focus outline.
const linkStyles =
  "inline-flex min-h-11 items-center rounded-control px-3 text-sm font-medium " +
  "text-muted-foreground transition-colors duration-150 hover:text-primary";

export function StoreNavigationLinks({
  storeHref,
  className,
}: StoreNavigationLinksProps) {
  return (
    <nav aria-label="Store" className={className}>
      <ul role="list" className={listStyles}>
        {storeSections.map((section) => (
          <li key={section.sectionId}>
            <Link href={`${storeHref}#${section.sectionId}`} className={linkStyles}>
              {section.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
