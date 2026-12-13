// The key that says which line is which (7.18).
// Server Component: no state.
//
// The text stays in the page's dark text colour; only the small marker
// beside it wears the line's colour, so the names are always easy to read
// (CH2).

type LegendSeries = {
  label: string;
  /** The line's colour, e.g. "#008a17". */
  colour: string;
};

type ChartLegendProps = {
  series: LegendSeries[];
};

// ── Styles ───────────────────────────────────────────────────

// One line, wrapping on narrow screens, 16px between entries.
const listStyles = "flex flex-wrap items-center gap-x-4 gap-y-1";

// 12px dark text with its marker, 6px apart.
const entryStyles = "flex items-center gap-1.5 text-xs text-foreground";

// A short 12px by 3px rounded bar, the shape of a piece of line.
const markerStyles = "h-0.75 w-3 shrink-0 rounded-full";

export function ChartLegend({ series }: ChartLegendProps) {
  return (
    <ul aria-label="Chart key" className={listStyles}>
      {series.map((entry) => (
        <li key={entry.label} className={entryStyles}>
          {/* Colour only, so hidden from screen readers: the name says it. */}
          <span
            aria-hidden="true"
            className={markerStyles}
            style={{ backgroundColor: entry.colour }}
          />
          {entry.label}
        </li>
      ))}
    </ul>
  );
}
