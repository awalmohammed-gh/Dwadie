"use client";

import { useId } from "react";
import { VariantOption } from "@/components/storefront/VariantOption";
import type { OptionSelection } from "@/lib/storefront";
import type { VendorProductOptionGroup } from "@/lib/types";

// A product's option groups (10.22, SV15), e.g. Size and Colour: each group
// a labelled set of chips (10.21), one chosen per group. The label also
// shows the choice: "Size: M".
//
// The page owns the choices: this shows them and reports changes.
// Client Component: it runs code when a chip is chosen.

type VariantSelectorProps = {
  /** The product's option groups, in order. */
  groups: VendorProductOptionGroup[];
  /** The chosen value in each group, by the group's name. */
  selection: OptionSelection;
  /** Called with the group's name and the newly chosen value. */
  onSelect: (groupName: string, value: string) => void;
  /** Whether a value can still be bought, given the other choices. */
  isValueAvailable: (groupName: string, value: string) => boolean;
  /** For layout only (outer spacing). */
  className?: string;
  showSwatches?: boolean;
};

const namedColours: Record<string, string> = {
  black: "#222", white: "#fff", brown: "#845438", green: "#225d43", red: "#ae2d36",
  blue: "#266398", navy: "#202b49", beige: "#dcc7a7", grey: "#818783", gray: "#818783",
  cream: "#f4e9d4", gold: "#c79535", pink: "#d784a9", orange: "#df7c37",
};

// ── Styles ───────────────────────────────────────────────────

// The groups, one under another, 20px apart.
const groupsStyles = "flex flex-col gap-5";

// The group's label: 14px semibold, the chosen value in normal weight grey.
const legendStyles = "text-sm font-semibold text-foreground";
const chosenValueStyles = "font-normal text-muted-foreground";

// The chips in a row, 8px apart, wrapping; 10px under the label.
const chipsRow = "mt-2.5 flex flex-wrap gap-2";

export function VariantSelector({
  groups,
  selection,
  onSelect,
  isValueAvailable,
  className,
  showSwatches = false,
}: VariantSelectorProps) {
  // A unique start for each group's radio name, so two selectors on one
  // page (as in the preview) never share a group.
  const idPrefix = useId();

  if (groups.length === 0) {
    return null;
  }

  let groupsClasses = groupsStyles;
  if (className) {
    groupsClasses = `${groupsStyles} ${className}`;
  }

  // A fieldset per group: screen readers hear "Size, group" before the
  // chips, and the arrow keys stay within one group.
  return (
    <div className={groupsClasses}>
      {groups.map((group) => {
        const chosen = selection[group.name] ?? "";
        return (
          <fieldset key={group.id}>
            <legend className={legendStyles}>
              {group.name}
              {chosen !== "" && <span className={chosenValueStyles}>: {chosen}</span>}
            </legend>
            <div className={chipsRow}>
              {group.values.map((value) => (
                <VariantOption
                  key={value}
                  name={`${idPrefix}-${group.id}`}
                  value={value}
                  checked={value === chosen}
                  unavailable={!isValueAvailable(group.name, value)}
                  swatch={showSwatches && /^colou?r$/i.test(group.name.trim()) ? namedColours[value.trim().toLowerCase()] : undefined}
                  onSelect={() => onSelect(group.name, value)}
                />
              ))}
            </div>
          </fieldset>
        );
      })}
    </div>
  );
}
