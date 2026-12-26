"use client";

// The choices on a marketplace product page, such as colour and size: one
// group under another, one value chosen in each. A colour group whose
// colours we know shows round samples; every other group shows boxes.
//
// Real radio buttons, hidden inside their labels: the arrow keys move
// within a group, and screen readers hear the group's name first.

import { useId, type CSSProperties, type ReactNode } from "react";
import type { OptionSelection } from "@/lib/storefront";
import type { VendorProductOptionGroup } from "@/lib/types";

type MarketplaceProductOptionsProps = {
  groups: VendorProductOptionGroup[];
  /** The chosen value in each group, by the group's name. */
  selection: OptionSelection;
  onSelect: (groupName: string, value: string) => void;
  /** Whether a value can be bought at all. */
  isValueAvailable: (groupName: string, value: string) => boolean;
  /** Shown beside the "Size" heading: the size guide button. */
  sizeHelp?: ReactNode;
};

const knownColours: Record<string, string> = {
  beige: "#dcc7a7", black: "#1c1c1b", blue: "#266398", brown: "#845438",
  burgundy: "#7a1f2b", cream: "#f4e9d4", gold: "#c79535", gray: "#818783",
  green: "#225d43", grey: "#818783", navy: "#202b49", orange: "#df7c37",
  pink: "#d784a9", red: "#ae2d36", white: "#ffffff",
};

/** The sample for a colour's name: "Black" is one colour, "White/Burgundy"
    two halves. Undefined when a name isn't one we know. */
function colourSample(name: string): CSSProperties | undefined {
  const colours = name.split("/").map((part) => knownColours[part.trim().toLowerCase()]);
  const [first, second = first, ...others] = colours;
  if (first === undefined || second === undefined || others.length > 0) {
    return undefined;
  }
  return { backgroundImage: `linear-gradient(135deg, ${first} 50%, ${second} 50%)` };
}

// ── Styles ───────────────────────────────────────────────────

const legendStyles = "text-sm font-bold text-foreground";

// The radio button is hidden, so its keyboard outline goes round the label.
const focusStyles =
  "has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 " +
  "has-[input:focus-visible]:outline-forest";

// A colour: a round sample and its name, 44px tall for an easy tap.
const colourStyles =
  `inline-flex min-h-11 items-center gap-2 rounded-lg px-1 text-[13px] lg:gap-3 lg:text-sm ${focusStyles}`;
const sampleStyles = "size-7 lg:size-8 shrink-0 rounded-full border border-foreground/20";

// The chosen colour: a lime ring inside a dark green one, as on the photos.
const chosenSampleStyles =
  "shadow-[0_0_0_2px_var(--color-accent),0_0_0_4px_var(--color-forest)]";

// Any other value: a white box, solid green when chosen.
const boxStyles =
  "inline-flex h-11 min-w-10 items-center justify-center rounded-lg border px-2.5 " +
  `text-sm font-semibold transition-colors lg:min-w-12 lg:px-3.5 ${focusStyles}`;
const chosenBoxStyles = "cursor-pointer border-forest bg-forest text-surface";
const otherBoxStyles = "cursor-pointer border-input/70 bg-surface text-foreground hover:border-forest";

const unavailableStyles = "cursor-not-allowed text-muted-foreground line-through";

export function MarketplaceProductOptions({
  groups,
  selection,
  onSelect,
  isValueAvailable,
  sizeHelp,
}: MarketplaceProductOptionsProps) {
  const idPrefix = useId();

  function renderValue(group: VendorProductOptionGroup, value: string, sample?: CSSProperties) {
    const isChosen = selection[group.name] === value;
    const isAvailable = isValueAvailable(group.name, value);

    let valueStyles = `${boxStyles} ${otherBoxStyles}`;
    let sampleClasses = sampleStyles;
    if (sample) {
      valueStyles = `${colourStyles} cursor-pointer`;
      if (isChosen) {
        sampleClasses = `${sampleStyles} ${chosenSampleStyles}`;
      }
    } else if (!isAvailable) {
      valueStyles = `${boxStyles} border-border bg-muted`;
    } else if (isChosen) {
      valueStyles = `${boxStyles} ${chosenBoxStyles}`;
    }
    if (!isAvailable) {
      valueStyles = `${valueStyles} ${unavailableStyles}`;
    }

    return (
      <label key={value} className={valueStyles}>
        <input
          type="radio"
          name={`${idPrefix}-${group.id}`}
          value={value}
          checked={isChosen}
          disabled={!isAvailable}
          onChange={() => onSelect(group.name, value)}
          className="sr-only"
        />
        {sample && <span aria-hidden="true" style={sample} className={sampleClasses} />}
        {value}
        {!isAvailable && <span className="sr-only">, unavailable</span>}
      </label>
    );
  }

  return (
    <div className="space-y-5">
      {groups.map((group) => {
        const isColour = /^colou?r$/i.test(group.name.trim());
        const isSize = /^size$/i.test(group.name.trim());
        const samples = group.values.map(colourSample);
        const showsSamples = isColour && samples.every((sample) => sample !== undefined);

        return (
          // relative: places the size guide at the end of the heading's line.
          <div key={group.id} className="relative">
            <fieldset className="min-w-0">
              <legend className={legendStyles}>{group.name}</legend>
              {showsSamples ? (
                <div className="mt-1.5 flex flex-wrap gap-x-2 gap-y-1 sm:gap-x-4 xl:gap-x-6">
                  {group.values.map((value, index) => renderValue(group, value, samples[index]))}
                </div>
              ) : (
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {group.values.map((value) => renderValue(group, value))}
                </div>
              )}
            </fieldset>
            {isSize && sizeHelp && <div className="absolute -top-3 right-0">{sizeHelp}</div>}
          </div>
        );
      })}
    </div>
  );
}
