// The key that says which bar is which (7.18).
// Server Component: no state.
//
// The text stays in the page's dark text colour; only the small marker
// beside it wears the bar's colour, so the names are always easy to read
// (CH2).

type LegendSeries = {
  label: string;
  /** The bar's colour, e.g. "#113f36". */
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

// A 10px square with slightly round corners, like a piece of bar.
const markerStyles = "size-2.5 shrink-0 rounded-[3px]";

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
