import type { Viewport } from "next";

// Colours the phone itself uses, written out because it can't read the ones in
// app/globals.css.

/** The marketplace's dark green, --color-forest. */
export const forestColour = "#0f5133";

/** Colours the phone's own bar at the top of the screen like the header under
    it (17.53). For the marketplace's pages: vendors' websites have their own
    colours. */
export const marketplaceViewport: Viewport = { themeColor: forestColour };
