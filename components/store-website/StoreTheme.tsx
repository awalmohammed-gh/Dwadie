import type { CSSProperties, ReactNode } from "react";
import { storeThemeVariablesForTemplate } from "@/lib/store-colours";
import { templateDefinitionFor } from "@/lib/store-templates";
import type { StoreBrandColours, StoreTemplateId } from "@/lib/types";

// The theme wrapper around every page of a vendor's website.
//
// Responsibilities:
//   1. Resolves the active template's colour palette (Tech, Boutique, Fresh,
//      Beauty or Artisan) blended with any contrast-checked custom colours
//      chosen by the vendor, and exposes them as CSS variables.
//   2. Points `--font-heading` at Plus Jakarta Sans for clean sans-serif
//      templates (Tech, Fresh) or Fraunces for editorial serif templates
//      (Boutique, Beauty, Artisan), while keeping Inter for body text.
//   3. Gives Boutique nearly square corners (17.32), Tech small ones (17.33)
//      and Beauty softer ones (17.35) on every photo, card, button and field;
//      the other templates keep Dwadie's rounded ones. Boutique's pages are
//      also wider, for its rows of six (--store-width, StoreContainer).
//   4. Applies the template's page background (`bg-store-page`) across the
//      full viewport height so internal pages and footers align cleanly.
//
// Server Component: no client JavaScript required.

type StoreThemeProps = {
  /** Which of the six website templates this store uses. Defaults to
      "artisan" so existing callers continue working without changes. */
  templateId?: StoreTemplateId;
  /** Optional vendor colour overrides (contrast-checked before use). */
  brandColours?: StoreBrandColours;
  /** The next/font variable class for the Fraunces serif heading font. */
  headingFontClassName: string;
  children: ReactNode;
};

// Full-height flex column painted in the active template's page surface.
const themeStyles = "flex min-h-full flex-1 flex-col bg-store-page text-foreground";

/** The same corners, whichever rounded class a part uses. */
function cornersOf(size: string) {
  return {
    "--radius-control": size,
    "--radius-lg": size,
    "--radius-xl": size,
    "--radius-2xl": size,
  };
}

// 94.75rem is 1516px: 1420px between the side padding.
const templateWidths: Partial<Record<StoreTemplateId, string>> = { boutique: "94.75rem" };

const templateCorners: Partial<Record<StoreTemplateId, ReturnType<typeof cornersOf>>> = {
  boutique: cornersOf("2px"),
  tech: cornersOf("8px"),
  beauty: cornersOf("10px"),
  fragrance: cornersOf("4px"),
};

export function StoreTheme({
  templateId = "artisan",
  brandColours,
  headingFontClassName,
  children,
}: StoreThemeProps) {
  const definition = templateDefinitionFor(templateId);

  // Tech and Fresh use crisp Plus Jakarta Sans headings; Boutique, Beauty,
  // Fragrance and Artisan use the editorial Fraunces serif loaded by the store layout.
  const headingFontVariable =
    definition.headingFont === "sans"
      ? "var(--font-plus-jakarta-sans)"
      : "var(--font-store-heading)";

  const variables = {
    ...storeThemeVariablesForTemplate(templateId, brandColours),
    ...templateCorners[templateId],
    "--font-heading": headingFontVariable,
    "--store-width": templateWidths[templateId],
  };

  return (
    <div
      data-store-template={templateId}
      style={variables as CSSProperties}
      className={`${headingFontClassName} ${themeStyles}`}
    >
      {children}
    </div>
  );
}
