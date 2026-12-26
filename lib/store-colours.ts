import { accentSwatches, relativeLuminance, tidyHexColor, type AccentSwatch } from "@/lib/settings";
import { templateDefinitionFor } from "@/lib/store-templates";
import type { StoreBrandColours, StoreTemplateId } from "@/lib/types";

// A store website's colours and template theme variables (Phase 16 and
// Multi-Template System).
//
// Every website starts from its selected template's recommended palette
// (or Dwadie's default colours when checked standalone). When a vendor
// supplies custom primary or accent HEX colours, each is checked for WCAG
// AA readability (4.5 to 1) against white and the template's surfaces. Any
// colour that fails falls back safely to the template's default, so
// unreadable text can never render.

// ── Dwadie's default fallback colours (VS14) ─────────────────

/** Dwadie's forest green. */
export const defaultPrimaryColour = "#113F36";

/** Default accent text colour when none is chosen (16.43). */
export const defaultAccentColour = "#113F36";

/** White, the colour of text on dark primary and action surfaces. */
const whiteColour = "#FFFFFF";

/** The Artisan template's cream page and deeper cream band surfaces. */
const creamColour = "#FAF6EC";
const bandColour = "#F3EDE1";

/** Default light backgrounds checked by the standalone Phase 16 helpers. */
const accentBackgrounds = [whiteColour, creamColour, bandColour];
const primaryBackgrounds = [...accentBackgrounds, "#F7F8F2", "#EEF2ED"];

/** How much of a brand colour is mixed into white for its pale tint. */
const paleTintShare = 0.08;

/** Minimum contrast ratio for normal body and button text (WCAG AA). */
const smallestContrast = 4.5;

// ── Contrast and tint helpers ────────────────────────────────

/** The contrast between two HEX colours, from 1 (identical) to 21 (black
    on white): (lighter + 0.05) divided by (darker + 0.05). */
export function contrastBetween(firstHex: string, secondHex: string): number {
  const first = relativeLuminance(firstHex);
  const second = relativeLuminance(secondHex);
  const lighter = Math.max(first, second);
  const darker = Math.min(first, second);
  return (lighter + 0.05) / (darker + 0.05);
}

/** Mixes a share of a HEX colour into white (for example 8% for a soft
    surface tint), matching CSS color-mix() in sRGB. */
export function tintOf(hex: string, share: number): string {
  const channels = [1, 3, 5].map((start) => {
    const value = parseInt(hex.slice(start, start + 2), 16);
    const mixed = Math.round(value * share + 255 * (1 - share));
    return mixed.toString(16).padStart(2, "0");
  });
  return `#${channels.join("").toUpperCase()}`;
}

/** Whether a colour reaches 4.5 to 1 against every background in the list. */
function readableOnAll(hex: string, backgrounds: string[]): boolean {
  return backgrounds.every(
    (background) => contrastBetween(hex, background) >= smallestContrast,
  );
}

/** Whether a colour can serve as the primary colour on the Artisan surfaces
    and shared controls. */
export function primaryIsReadable(hex: string): boolean {
  return readableOnAll(hex, [...primaryBackgrounds, tintOf(hex, paleTintShare)]);
}

/** Whether a colour can serve as an accent text colour on the Artisan surfaces. */
export function accentIsReadable(hex: string): boolean {
  return readableOnAll(hex, accentBackgrounds);
}

/** Normalizes and validates a vendor-chosen HEX colour against a contrast rule. */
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

// ── Standalone colours (kept for existing Phase 16 checks) ───

export type StoreColours = {
  primary: string;
  accent: string;
  primaryIsVendors: boolean;
  accentIsVendors: boolean;
};

/** Resolves vendor colours against Dwadie's standalone defaults. */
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

// ── Choosing the colours in the dashboard (17.16) ────────────
// Each template has its own backgrounds, so a colour is checked against the
// chosen template. Without this, a colour too light to read would be saved
// but never shown.

/** The colours to suggest: the settings' list and two warm ones. */
const suggestedColours: AccentSwatch[] = [
  ...accentSwatches,
  { name: "Terracotta", hex: "#A64B25" },
  { name: "Ochre", hex: "#8A5A12" },
];

/** Whether a colour works as the website's main colour in this template. */
export function mainColourWorks(hex: string, templateId: StoreTemplateId): boolean {
  return (
    primaryIsReadable(hex) &&
    storeColoursForTemplate(templateId, { primary: hex }).primaryIsVendors
  );
}

/** Whether a colour works as the website's detail colour in this template. */
export function detailColourWorks(hex: string, templateId: StoreTemplateId): boolean {
  return (
    accentIsReadable(hex) &&
    storeColoursForTemplate(templateId, { accent: hex }).accentIsVendors
  );
}

/** The template's own colour first, then the suggested ones that can be read
    in this template. */
function swatchesWith(ownColour: string, works: (hex: string) => boolean): AccentSwatch[] {
  const others = suggestedColours.filter(({ hex }) => hex !== ownColour && works(hex));
  return [{ name: "Template colour", hex: ownColour }, ...others];
}

export function mainColourSwatches(templateId: StoreTemplateId): AccentSwatch[] {
  const own = storeColoursForTemplate(templateId).action;
  return swatchesWith(own, (hex) => mainColourWorks(hex, templateId));
}

export function detailColourSwatches(templateId: StoreTemplateId): AccentSwatch[] {
  const own = storeColoursForTemplate(templateId).accent;
  return swatchesWith(own, (hex) => detailColourWorks(hex, templateId));
}

/** Checks a typed website colour. Empty is fine: a swatch is used. */
function checkWebsiteColour(
  text: string,
  works: (hex: string) => boolean,
): string | undefined {
  if (text.trim() === "") {
    return undefined;
  }
  const hex = tidyHexColor(text);
  if (hex === undefined) {
    return "Enter a HEX colour, like #1A7F5A.";
  }
  if (!works(hex)) {
    return "This colour is too light to read. Choose a darker one.";
  }
  return undefined;
}

export function checkMainColour(text: string, templateId: StoreTemplateId): string | undefined {
  return checkWebsiteColour(text, (hex) => mainColourWorks(hex, templateId));
}

export function checkDetailColour(text: string, templateId: StoreTemplateId): string | undefined {
  return checkWebsiteColour(text, (hex) => detailColourWorks(hex, templateId));
}

// ── Template-aware colours and CSS variables ─────────────────

export type ResolvedTemplateColours = {
  primary: string;
  action: string;
  accent: string;
  highlight: string;
  page: string;
  band: string;
  footer: string;
  primaryIsVendors: boolean;
  accentIsVendors: boolean;
};

/** Resolves the full colour set for a given template, applying the
    vendor's custom primary and accent colours whenever they pass 4.5 to 1
    readability against white and the template's own page and band surfaces. */
export function storeColoursForTemplate(
  templateId: StoreTemplateId,
  brandColours?: StoreBrandColours,
): ResolvedTemplateColours {
  const { palette } = templateDefinitionFor(templateId);
  const templateSurfaces = [whiteColour, palette.page, palette.band];

  const vendorPrimary = usableColour(brandColours?.primary, (hex) =>
    readableOnAll(hex, [...templateSurfaces, tintOf(hex, paleTintShare)]),
  );
  const vendorAccent = usableColour(brandColours?.accent, (hex) =>
    readableOnAll(hex, templateSurfaces),
  );

  // When a vendor customizes their primary colour, interactive buttons and
  // the footer follow it unless the template separates primary and action
  // (like Tech's navy header/hero and electric-blue actions) and the vendor
  // only customized one or neither.
  const primary = vendorPrimary ?? palette.primary;
  const action = vendorPrimary ?? palette.action;
  const accent = vendorAccent ?? palette.accent;
  const footer = vendorPrimary ?? palette.footer;

  return {
    primary,
    action,
    accent,
    highlight: palette.highlight,
    page: palette.page,
    band: palette.band,
    footer,
    primaryIsVendors: vendorPrimary !== undefined,
    accentIsVendors: vendorAccent !== undefined,
  };
}

/** CSS custom property map applied to the store website wrapper. */
export type ThemeVariables = Record<`--${string}`, string>;

/** Builds CSS variables from standalone StoreColours (Artisan defaults). */
export function storeThemeVariables(colours: StoreColours): ThemeVariables {
  const primaryHover = `color-mix(in srgb, ${colours.primary} 85%, black)`;
  const primarySoft = tintOf(colours.primary, paleTintShare);

  return {
    "--color-store-page": creamColour,
    "--color-store-band": bandColour,
    "--color-store-primary": colours.primary,
    "--color-store-primary-hover": primaryHover,
    "--color-store-primary-soft": primarySoft,
    "--color-store-action": colours.primary,
    "--color-store-action-hover": primaryHover,
    "--color-store-action-soft": primarySoft,
    "--color-store-accent": colours.accent,
    "--color-store-highlight": colours.accent,
    "--color-store-footer": colours.primary,
    "--color-primary": colours.primary,
    "--color-primary-hover": primaryHover,
    "--color-primary-soft": primarySoft,
  };
}

/** Builds the complete set of CSS custom properties for any of the five
    store templates so both template components and shared controls (cart,
    product options, buttons, badges) inherit the store's palette. */
export function storeThemeVariablesForTemplate(
  templateId: StoreTemplateId,
  brandColours?: StoreBrandColours,
): ThemeVariables {
  const colours = storeColoursForTemplate(templateId, brandColours);
  const primaryHover = `color-mix(in srgb, ${colours.primary} 85%, black)`;
  const primarySoft = tintOf(colours.primary, paleTintShare);
  const actionHover = `color-mix(in srgb, ${colours.action} 85%, black)`;
  const actionSoft = tintOf(colours.action, paleTintShare);

  return {
    "--color-store-page": colours.page,
    "--color-store-band": colours.band,
    "--color-store-primary": colours.primary,
    "--color-store-primary-hover": primaryHover,
    "--color-store-primary-soft": primarySoft,
    "--color-store-action": colours.action,
    "--color-store-action-hover": actionHover,
    "--color-store-action-soft": actionSoft,
    "--color-store-accent": colours.accent,
    "--color-store-highlight": colours.highlight,
    "--color-store-footer": colours.footer,
    // Point shared UI tokens (--color-primary) at the template's interactive
    // action colour so reused AddToCartButton, option pills and cart actions
    // automatically match the template (for example Electric Blue on Tech).
    "--color-primary": colours.action,
    "--color-primary-hover": actionHover,
    "--color-primary-soft": actionSoft,
  };
}
