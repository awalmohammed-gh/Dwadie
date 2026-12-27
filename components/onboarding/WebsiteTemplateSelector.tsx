import { Check } from "lucide-react";
import { storeTemplateList } from "@/lib/store-templates";
import type { StoreTemplateId } from "@/lib/types";

// Accessible radio-card selector for choosing one of Dwadie's five website
// templates (Tech, Boutique, Fresh, Beauty and Artisan).
//
// Used in both vendor onboarding (Step 3: Branding) and dashboard Branding
// Settings so vendors receive an automatic recommendation from their
// business category and can switch templates at any time without losing
// products or categories.

type WebsiteTemplateSelectorProps = {
  /** Currently selected website template ID. */
  value: StoreTemplateId;
  /** Template automatically recommended for the vendor's category. */
  recommendedId?: StoreTemplateId;
  /** Radio group name attribute so multiple instances never collide. */
  name?: string;
  /** Show concise options alongside a live preview. */
  compact?: boolean;
  /** Called whenever the vendor picks a template. */
  onChange: (templateId: StoreTemplateId) => void;
};

// ── Styles ───────────────────────────────────────────────────

const gridStyles = "grid grid-cols-1 gap-3 sm:grid-cols-2";

const optionLabelBaseStyles =
  "group relative flex cursor-pointer flex-col justify-between gap-3 " +
  "rounded-xl border transition-colors duration-150 " +
  "has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 " +
  "has-[:focus-visible]:outline-primary";

const selectedCardStyles = "border-primary bg-primary-soft/45 ring-1 ring-primary";
const unselectedCardStyles =
  "border-border bg-surface hover:border-input hover:bg-background";

const topRowStyles = "flex items-start justify-between gap-2";
// On a narrow card the pill goes under the tick instead of pushing it out.
const titleClusterStyles = "flex min-w-0 flex-1 flex-wrap items-center gap-2";

const titleStyles = "font-heading text-[15px] font-bold text-foreground";

const recommendedPillStyles =
  "inline-flex items-center rounded-full bg-accent px-2 py-0.5 text-[11px] " +
  "font-semibold text-primary";

const checkCircleBaseStyles =
  "flex size-5 shrink-0 items-center justify-center rounded-full border";

const selectedCircleStyles = "border-primary bg-primary text-surface";
const unselectedCircleStyles = "border-input bg-surface";

const applicableTextStyles = "mt-1 text-xs leading-4.5 text-muted-foreground";

// Small palette preview swatches showing the template's signature colours.
const paletteRowStyles = "flex items-center justify-between gap-2 pt-1";
const swatchesStyles = "flex items-center gap-1.5";
const swatchDotStyles = "size-4 rounded-full border border-border";
const fontTagStyles =
  "text-[11px] font-medium text-muted-foreground";

export function WebsiteTemplateSelector({
  value,
  recommendedId,
  name = "website-template",
  compact = false,
  onChange,
}: WebsiteTemplateSelectorProps) {
  return (
    <fieldset>
      <legend className="sr-only">Choose a website template</legend>

      <div className={compact ? "grid grid-cols-2 gap-2.5" : gridStyles}>
        {storeTemplateList.map((template) => {
          const isSelected = template.id === value;
          const isRecommended = template.id === recommendedId;
          const cardTone = isSelected
            ? selectedCardStyles
            : unselectedCardStyles;
          const circleTone = isSelected
            ? selectedCircleStyles
            : unselectedCircleStyles;

          return (
            <label
              key={template.id}
              className={`${optionLabelBaseStyles} ${cardTone} ${compact ? "p-3" : "p-4"}`}
            >
              <input
                type="radio"
                name={name}
                value={template.id}
                checked={isSelected}
                onChange={() => onChange(template.id)}
                className="sr-only"
              />

              <div>
                <div className={topRowStyles}>
                  <div className={titleClusterStyles}>
                    <span className={titleStyles}>{template.label}</span>
                    {isRecommended && (
                      <span className={recommendedPillStyles}>Recommended</span>
                    )}
                  </div>

                  <span
                    aria-hidden="true"
                    className={`${checkCircleBaseStyles} ${circleTone}`}
                  >
                    {isSelected && <Check className="size-3" />}
                  </span>
                </div>

                {!compact && <p className={applicableTextStyles}>{template.applicableBusinesses}</p>}
              </div>

              <div className={paletteRowStyles}>
                <div
                  aria-hidden="true"
                  className={swatchesStyles}
                >
                  <span
                    style={{ backgroundColor: template.palette.primary }}
                    className={swatchDotStyles}
                  />
                  <span
                    style={{ backgroundColor: template.palette.action }}
                    className={swatchDotStyles}
                  />
                  <span
                    style={{ backgroundColor: template.palette.band }}
                    className={swatchDotStyles}
                  />
                  <span
                    style={{ backgroundColor: template.palette.page }}
                    className={swatchDotStyles}
                  />
                </div>

                {!compact && (
                  <span className={fontTagStyles}>
                    {template.headingFont === "serif" ? "Editorial serif" : "Modern sans"}
                  </span>
                )}
              </div>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
