import { relativeLuminance, tidyHexColor } from "@/lib/settings";
import type { StoreBrandColours } from "@/lib/types";

// A store website's colours (Phase 16, 16.4 and 16.5).
//
// Every website starts from Dwadie's own colours (decision VS14). A vendor
// may choose a primary and an accent colour (VS8). Each is used only when
// text on it stays readable (VS15); otherwise Dwadie's colour is used, so
// nothing unreadable can ever show.
//
//   primary  buttons, links, active navigation, selected options. White
//            text sits on it, and it is used as text on white, on the
//            page's light greys and on its own pale tint, so it must
//            reach 4.5 to 1 against each of them.
//   accent   small highlights and the announcement bar. Dark text sits on
//            it, so it must reach 4.5 to 1 against the dark text colour.

// ── Dwadie's colours (VS14) ──────────────────────────────────
// The same values as the colour tokens in app/globals.css.

/** Dwadie's forest green. */
export const defaultPrimaryColour = "#113F36";

/** Dwadie's lime. */
export const defaultAccentColour = "#D6F36B";

/** The dark text colour (the `foreground` token). */
export const darkTextColour = "#17221E";

/** White, the colour of text on the primary colour. */
const whiteColour = "#FFFFFF";

/** The light backgrounds the primary colour is used as text on: white,
    the page background (`background`) and the light grey behind hovered
    buttons (`muted`). The pale tint is checked as well, below. */
const lightBackgrounds = [whiteColour, "#F7F8F2", "#EEF2ED"];

/** How much of the primary colour is in its pale tint. */
const paleTintShare = 0.08;

/** The least contrast for normal text (WCAG AA). */
const smallestContrast = 4.5;

// ── Checks ───────────────────────────────────────────────────

/** The contrast between two HEX colours, from 1 (none) to 21 (black on
    white): (lighter + 0.05) divided by (darker + 0.05). */
export function contrastBetween(firstHex: string, secondHex: string): number {
  const first = relativeLuminance(firstHex);
  const second = relativeLuminance(secondHex);
  const lighter = Math.max(first, second);
  const darker = Math.min(first, second);
  return (lighter + 0.05) / (darker + 0.05);
}

/** A little of a HEX colour mixed into white, e.g. 8% for a pale tint,
    as a HEX colour. Mixes each of red, green and blue the way the CSS
    color-mix() function does in sRGB. */
export function tintOf(hex: string, share: number): string {
  const channels = [1, 3, 5].map((start) => {
    const value = parseInt(hex.slice(start, start + 2), 16);
    const mixed = Math.round(value * share + 255 * (1 - share));
    return mixed.toString(16).padStart(2, "0");
  });
  return `#${channels.join("").toUpperCase()}`;
}

/** Whether a colour can be the primary colour: white text on it, and it
    as text on each light background and on its own pale tint, all reach
    4.5 to 1. */
export function primaryIsReadable(hex: string): boolean {
  const backgrounds = [...lightBackgrounds, tintOf(hex, paleTintShare)];
  return backgrounds.every(
    (background) => contrastBetween(hex, background) >= smallestContrast,
  );
}

/** Whether a colour can be the accent colour: dark text on it reaches
    4.5 to 1. */
export function accentIsReadable(hex: string): boolean {
  return contrastBetween(hex, darkTextColour) >= smallestContrast;
}

// ── The colours a website uses ───────────────────────────────

/** The colours a website shows, and whether each is the vendor's own. */
export type StoreColours = {
  primary: string;
  accent: string;
  /** True when the primary colour is the vendor's, false when it is
      Dwadie's (none chosen, not a colour, or not readable). */
  primaryIsVendors: boolean;
  accentIsVendors: boolean;
};

/** The vendor's colour written the standard way, when it is a HEX colour
    that passes its check, or undefined. */
function usableColour(
  chosen: string | undefined,
  isReadable: (hex: string) => boolean,
): string | undefined {
  if (chosen === undefined) {
    return undefined;
  }
  const hex = tidyHexColor(chosen);
  if (hex === undefined || !isReadable(hex)) {
    return undefined;
  }
  return hex;
}

/** The colours a website shows: each of the vendor's colours that passes
    its check, and Dwadie's colour for the rest (VS15). */
export function storeColours(brandColours: StoreBrandColours | undefined): StoreColours {
  const vendorPrimary = usableColour(brandColours?.primary, primaryIsReadable);
  const vendorAccent = usableColour(brandColours?.accent, accentIsReadable);

  return {
    primary: vendorPrimary ?? defaultPrimaryColour,
    accent: vendorAccent ?? defaultAccentColour,
    primaryIsVendors: vendorPrimary !== undefined,
    accentIsVendors: vendorAccent !== undefined,
  };
}

// ── Theme variables (16.5) ───────────────────────────────────

/** CSS variables, by name, e.g. { "--color-store-primary": "#9F1239" }. */
export type ThemeVariables = Record<`--${string}`, string>;

/** The CSS variables the website's frame sets (decision VS16), so every
    part inside uses the store's colours:
    - the store tokens (`bg-store-primary`, `text-store-primary`,
      `bg-store-accent`, ...), used by the website's own parts;
    - the existing primary tokens, pointed at the store's primary colour,
      so the approved parts reused on the website (buttons, option pills,
      quantity controls, the cart) follow it too, unchanged.
    Hover and pale shades are mixed from the colour itself, so a vendor
    chooses only two colours. Dwadie's lime accent token is left alone:
    approved parts use it with Dwadie's green text, which another accent
    might not suit. */
export function storeThemeVariables(colours: StoreColours): ThemeVariables {
  // 85% of the colour and 15% black: a slightly darker hover shade.
  const primaryHover = `color-mix(in srgb, ${colours.primary} 85%, black)`;
  // 8% of the colour on white: a pale tint for selected and soft areas.
  // Worked out here, not in CSS, so it is the same tint primaryIsReadable
  // checked.
  const primarySoft = tintOf(colours.primary, paleTintShare);
  // 90% of the accent and 10% black, for hovering on accent areas.
  const accentHover = `color-mix(in srgb, ${colours.accent} 90%, black)`;

  return {
    "--color-store-primary": colours.primary,
    "--color-store-primary-hover": primaryHover,
    "--color-store-primary-soft": primarySoft,
    "--color-store-accent": colours.accent,
    "--color-store-accent-hover": accentHover,
    "--color-primary": colours.primary,
    "--color-primary-hover": primaryHover,
    "--color-primary-soft": primarySoft,
  };
}
