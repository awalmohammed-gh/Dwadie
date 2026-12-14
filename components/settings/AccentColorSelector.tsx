"use client";

import { useId, useState } from "react";
import { ColorSwatch } from "@/components/settings/ColorSwatch";
import { Input } from "@/components/ui/Input";
import {
  accentSwatches,
  checkAccentColor,
  contrastWithWhite,
  tidyHexColor,
} from "@/lib/settings";

// The store's accent colour (12.9, ST3, ST4): a row of suggested colours
// (12.8), then an optional box for any HEX colour.
//
// Every suggested colour keeps white text readable. A typed colour is used
// only once it is a proper HEX colour that also keeps white text readable
// (4.5 to 1); otherwise a message says what to change, after the vendor
// leaves the box or tries to save. Choosing a swatch empties the box.
//
// The branding form keeps what is typed, so "Save changes" can refuse a
// wrong colour and "Cancel" can empty the box.
//
// For now the colour shows in the store preview (12.10) only (ST3).
//
// Client Component: it remembers whether the box has been left.

type AccentColorSelectorProps = {
  /** The chosen colour, e.g. "#113F36". */
  value: string;
  /** Called with a new colour that passed the checks. */
  onChange: (color: string) => void;
  /** What is typed in the HEX box, "" for nothing. */
  typedColor: string;
  onTypedColorChange: (text: string) => void;
  /** Show the HEX box's message even before it is left, e.g. after a
      try to save. */
  showError: boolean;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// "Suggested colours" above the swatches, like the approved Input's label.
const legendStyles = "mb-3 block text-sm font-medium text-foreground";

// The swatches in a row, 12px apart, wrapping on narrow phones. A little
// room around them for the chosen ring.
const swatchRow = "flex flex-wrap gap-3 p-1";

// The HEX box: 24px under the swatches, no wider than 240px.
const hexFieldStyles = "mt-6 max-w-60";

// The line saying how readable the chosen colour is: 13px grey.
const contrastNoteStyles = "mt-3 text-[13px] text-muted-foreground";

export function AccentColorSelector({
  value,
  onChange,
  typedColor,
  onTypedColorChange,
  showError,
  className,
}: AccentColorSelectorProps) {
  const groupName = useId();

  // Whether the HEX box has been left once (messages wait until then, so
  // typing "#1" isn't called wrong).
  const [hasLeftBox, setHasLeftBox] = useState(false);

  const typedMessage = checkAccentColor(typedColor);
  let messageToShow: string | undefined;
  if (hasLeftBox || showError) {
    messageToShow = typedMessage;
  }

  function chooseSwatch(color: string) {
    onTypedColorChange("");
    setHasLeftBox(false);
    onChange(color);
  }

  // A typed colour is used as soon as it passes the checks.
  function changeTypedHex(text: string) {
    onTypedColorChange(text);
    const hex = tidyHexColor(text);
    if (hex !== undefined && checkAccentColor(hex) === undefined) {
      onChange(hex);
    }
  }

  // Shown as "8.9 to 1", rounded to one decimal place.
  const contrastText = `${contrastWithWhite(value).toFixed(1)} to 1`;

  return (
    <div className={className}>
      <fieldset>
        <legend className={legendStyles}>Suggested colours</legend>
        <div className={swatchRow}>
          {accentSwatches.map((swatch) => (
            <ColorSwatch
              key={swatch.hex}
              name={groupName}
              color={swatch.hex}
              label={swatch.name}
              checked={swatch.hex === value}
              onSelect={() => chooseSwatch(swatch.hex)}
            />
          ))}
        </div>
      </fieldset>

      <Input
        label="Custom colour (optional)"
        name="accentColor"
        placeholder="#1A7F5A"
        autoComplete="off"
        spellCheck={false}
        maxLength={7}
        value={typedColor}
        onChange={(event) => changeTypedHex(event.target.value)}
        onBlur={() => setHasLeftBox(true)}
        helperText="A HEX colour dark enough for white text."
        error={messageToShow}
        className={hexFieldStyles}
      />

      <p className={contrastNoteStyles}>
        Chosen: {value}. White text on it: {contrastText}.
      </p>
    </div>
  );
}
