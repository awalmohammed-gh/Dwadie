import type { CSSProperties, ReactNode } from "react";
import { storeColours, storeThemeVariables } from "@/lib/store-colours";
import type { StoreBrandColours } from "@/lib/types";

// The look of one store's website (16.5, VS16, 16.42): a wrapper round
// every page of the website that
//   1. sets the colour variables to the store's own colours, so everything
//      inside that uses `bg-store-primary`, `bg-primary` and the like shows
//      the store's colours instead of Dwadie's;
//   2. points the heading font at the store's serif font, so every
//      `font-heading` and every h1 to h6 inside is serif, while buttons and
//      body text keep Inter;
//   3. paints the page a warm cream.
//
// The colours are checked first (lib/store-colours.ts): a colour that
// would make text hard to read is replaced by Dwadie's (VS15).
//
// Server Component: the colours are known when the page is built.

type StoreThemeProps = {
  /** The vendor's chosen colours. Leave out for Dwadie's colours. */
  brandColours?: StoreBrandColours;
  /** The class next/font gives the serif font. It creates the
      --font-store-heading variable this wrapper points headings at. */
  headingFontClassName: string;
  children: ReactNode;
};

// Fills the page's height (the body is a column), on cream, so the footer
// stays at the bottom of short pages.
const themeStyles = "flex min-h-full flex-1 flex-col bg-cream";

export function StoreTheme({
  brandColours,
  headingFontClassName,
  children,
}: StoreThemeProps) {
  const variables = {
    ...storeThemeVariables(storeColours(brandColours)),
    // The heading font of every heading inside this wrapper.
    "--font-heading": "var(--font-store-heading)",
  };

  // React's style type doesn't list custom variables such as
  // --color-store-primary, so the object is passed as CSS properties.
  return (
    <div
      style={variables as CSSProperties}
      className={`${headingFontClassName} ${themeStyles}`}
    >
      {children}
    </div>
  );
}
