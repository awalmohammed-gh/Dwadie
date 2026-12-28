import type { WeekdayClicks } from "@/lib/shop-figures";

// A bar for each day of the week, with its usual number of WhatsApp clicks
// on top (18.8). The busiest day is dark green, the others pale.
// Server Component: no state.
//
// Every number is printed, so there is nothing to point at. Screen readers
// hear a list, e.g. "Saturday: about 10".

type WeekdayBarsProps = {
  days: WeekdayClicks[];
  busiest: WeekdayClicks;
};

// ── Styles ───────────────────────────────────────────────────

const listStyles = "flex gap-1.5 border-b border-border @sm:gap-2.5";
const columnStyles = "flex min-w-0 flex-1 flex-col items-center";

// The bars stand in a 112px tall area, with room for the number above.
const barArea = "flex h-33 w-full flex-col items-center justify-end gap-1";
const tallestBar = 112;
const barBase = "w-full max-w-6 rounded-t-[4px]";
const busiestBar = "bg-primary";
const otherBar = "bg-[#a9c4b7]";

const numberBase = "text-xs tabular-nums";
const busiestText = "font-bold text-foreground";
const otherText = "text-muted-foreground";

export function WeekdayBars({ days, busiest }: WeekdayBarsProps) {
  return (
    <div className="min-w-0">
      <p className="mb-2 text-xs text-muted-foreground">Usual WhatsApp clicks each day</p>

      <ul role="list" className={listStyles}>
        {days.map((day) => {
          const isBusiest = day.name === busiest.name;
          const height = busiest.average > 0 ? (day.average / busiest.average) * tallestBar : 0;

          return (
            <li key={day.name} className={columnStyles}>
              <span className="sr-only">
                {day.name}: about {Math.round(day.average)}
              </span>
              <span aria-hidden="true" className={barArea}>
                <span className={`${numberBase} ${isBusiest ? busiestText : otherText}`}>
                  {Math.round(day.average)}
                </span>
                <span
                  className={`${barBase} ${isBusiest ? busiestBar : otherBar}`}
                  style={{ height }}
                />
              </span>
            </li>
          );
        })}
      </ul>

      {/* The days' names, under the line the bars stand on. */}
      <div aria-hidden="true" className="mt-1.5 flex gap-1.5 text-xs @sm:gap-2.5">
        {days.map((day) => (
          <span
            key={day.name}
            className={`flex-1 text-center ${day.name === busiest.name ? busiestText : otherText}`}
          >
            {day.name.slice(0, 3)}
          </span>
        ))}
      </div>
    </div>
  );
}
