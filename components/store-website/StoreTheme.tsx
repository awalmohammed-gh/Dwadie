import type { CSSProperties, ReactNode } from "react";
import { storeColours, storeThemeVariables } from "@/lib/store-colours";
import type { StoreBrandColours } from "@/lib/types";

// The colours of one store's website (16.5, VS16): a wrapper round every
// page of the website that sets the colour variables to the store's own
// colours. Everything inside that uses `bg-store-primary`, `bg-primary`
// and the like then shows the store's colours instead of Dwadie's.
//
// The colours are checked first (lib/store-colours.ts): a colour that
// would make text hard to read is replaced by Dwadie's (VS15).
//
// Server Component: the colours are known when the page is built.

type StoreThemeProps = {
  /** The vendor's chosen colours. Leave out for Dwadie's colours. */
  brandColours?: StoreBrandColours;
  children: ReactNode;
};

// Fills the page's height (the body is a column), on white, so the footer
// stays at the bottom of short pages.
const themeStyles = "flex min-h-full flex-1 flex-col bg-surface";

export function StoreTheme({ brandColours, children }: StoreThemeProps) {
  const variables = storeThemeVariables(storeColours(brandColours));

  // React's style type doesn't list custom variables such as
  // --color-store-primary, so the object is passed as CSS properties.
  return (
    <div style={variables as CSSProperties} className={themeStyles}>
      {children}
    </div>
  );
}
