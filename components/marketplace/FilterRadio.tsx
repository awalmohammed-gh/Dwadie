import type { ComponentProps } from "react";

// One choice of several in a marketplace filter list, e.g. a town (17.44). The
// same row as FilterCheckbox, with a round button: choosing one lets go of
// the one before.
//
// Server-compatible: a real native radio button. Give every row of a list the
// same `name`, so the arrow keys move between them.

type FilterRadioProps = Omit<ComponentProps<"input">, "type" | "children" | "className"> & {
  label: string;
  /** How many products it would show. */
  count: number;
};

const rowStyles =
  "group flex min-h-9 cursor-pointer items-start gap-2.5 py-2 text-sm leading-5 text-foreground " +
  "pointer-coarse:min-h-11 pointer-coarse:py-3";

// Chosen: a dark green ring with a green dot (the thick border leaves the dot).
const buttonStyles =
  "mt-px size-4.5 shrink-0 cursor-pointer appearance-none rounded-full border-2 border-input bg-surface " +
  "group-hover:border-forest checked:border-forest checked:bg-forest checked:shadow-[inset_0_0_0_2.5px_white]";

export function FilterRadio({ label, count, ...inputProps }: FilterRadioProps) {
  const countText = count === 1 ? "1 item" : `${count} items`;

  return (
    <label className={rowStyles}>
      <input type="radio" aria-label={`${label}, ${countText}`} className={buttonStyles} {...inputProps} />
      <span className="min-w-0 flex-1 wrap-break-word">{label}</span>
      <span aria-hidden="true" className="shrink-0 text-muted-foreground tabular-nums">{count}</span>
    </label>
  );
}
