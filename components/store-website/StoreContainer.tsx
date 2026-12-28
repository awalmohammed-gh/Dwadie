import type { ReactNode } from "react";

// The width of a store website's content (16.6, VS18): at most 1320px,
// centred, with side padding that grows with the screen. A template can set
// its own width with --store-width (StoreTheme). The shared PageContainer (1280px) is left as it is for the rest of Dwadie.
//
// Server Component: no state.

type StoreContainerProps = {
  children: ReactNode;
  /** For layout only (outer spacing). */
  className?: string;
};

// 82.5rem is 1320px.
// Side padding: 16px on phones, 20px from 640px, 32px from 1024px and
// 48px from 1280px.
const containerStyles = 
  "mx-auto w-full max-w-[var(--store-width,82.5rem)] px-4 sm:px-5 lg:px-8 xl:px-12";

export function StoreContainer({ children, className }: StoreContainerProps) {
  let classes = containerStyles;
  if (className !== undefined) {
    classes = `${containerStyles} ${className}`;
  }

  return <div className={classes}>{children}</div>;
}
