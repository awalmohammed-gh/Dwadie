"use client";

// The drawing inside the performance chart (part of 7.19): a 220px tall line
// chart with one line per series, faint grid lines, labelled axes, and a
// crosshair with a tooltip on hover.
//
// Client Component: it measures its own width, so the text is never
// stretched, and remembers which point the pointer is over.
//
// The tooltip is a convenience only. Every figure is also in the table view
// (PerformanceTable), so nothing is hidden behind hovering (CH4).

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
} from "react";
import {
  formatCount,
  performanceSeries,
  type PerformancePoint,
  type PerformanceSeriesKey,
} from "@/lib/dashboard";

type PerformancePlotProps = {
  points: PerformancePoint[];
  /** Read to screen readers, e.g. "Product views and store visits, last 30 days". */
  description: string;
};

// ── Sizes (CH5) ──────────────────────────────────────────────

// 220px tall. PerformanceTable uses the same height (h-55): change both together.
const plotHeight = 220;

// Room around the drawing area for the labels:
//   left   → the numbers on the side, e.g. "300"
//   bottom → the dates underneath
//   right  → half of the last date, which is centred on its point
const margin = { top: 14, right: 24, bottom: 28, left: 38 };

// Dates are at least this far apart, so they never overlap.
const minimumDateSpacing = 66;

// ── Styles ───────────────────────────────────────────────────

// relative: the tooltip is placed against this box.
const wrapperStyles = "relative w-full";

// 11.5px grey axis labels.
const axisLabelStyles = "fill-muted-foreground text-[11.5px]";

// The tooltip: a small white card with a soft shadow, above the chart.
// pointer-events-none lets the pointer keep moving over the chart under it.
const tooltipStyles =
  "pointer-events-none absolute top-2 z-10 min-w-36 rounded-lg border border-border " +
  "bg-surface px-3 py-2 text-xs text-foreground shadow-[0_8px_24px_rgb(23_34_30/0.12)]";

const tooltipTitleStyles = "mb-1 font-semibold";
const tooltipRowStyles = "flex items-center gap-2";
const tooltipValueStyles = "ml-auto pl-3 font-semibold tabular-nums";
const tooltipMarkerStyles = "h-0.75 w-3 shrink-0 rounded-full";

// ── Scale helpers ────────────────────────────────────────────

// A round step for the side numbers: 1, 2 or 5 times a power of ten,
// so the labels read 0, 100, 200, 300 rather than 0, 94, 188, 282.
function roundStep(roughStep: number): number {
  const powerOfTen = 10 ** Math.floor(Math.log10(roughStep));
  const leading = roughStep / powerOfTen;

  if (leading <= 1) {
    return powerOfTen;
  }
  if (leading <= 2) {
    return 2 * powerOfTen;
  }
  if (leading <= 5) {
    return 5 * powerOfTen;
  }
  return 10 * powerOfTen;
}

// The side numbers, from 0 to just above the highest value, in about 3 steps.
function sideTicks(highestValue: number): number[] {
  const step = roundStep(Math.max(highestValue, 1) / 3);
  const top = Math.ceil(highestValue / step) * step;

  const ticks: number[] = [];
  for (let value = 0; value <= top; value += step) {
    ticks.push(value);
  }
  return ticks;
}

// ── Component ────────────────────────────────────────────────

export function PerformancePlot({ points, description }: PerformancePlotProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);

  // The chart's width in pixels. 0 until it has been measured in the browser.
  const [width, setWidth] = useState(0);

  // The point under the pointer, or null when the pointer is elsewhere.
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Measure the width now and whenever it changes (window resize, sidebar).
  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (wrapper === null) {
      return;
    }
    const observer = new ResizeObserver(() => {
      setWidth(wrapper.clientWidth);
    });
    observer.observe(wrapper);
    return () => observer.disconnect();
  }, []);

  // Not measured yet: keep the space, so nothing jumps when it appears.
  if (width === 0) {
    return <div ref={wrapperRef} className={wrapperStyles} style={{ height: plotHeight }} />;
  }

  // The drawing area inside the margins.
  const drawingWidth = width - margin.left - margin.right;
  const drawingHeight = plotHeight - margin.top - margin.bottom;
  const drawingBottom = margin.top + drawingHeight;

  // The highest value across both lines sets the side scale.
  const allValues = points.flatMap((point) => [point.storeViews, point.productViews]);
  const ticks = sideTicks(Math.max(...allValues));
  const scaleTop = ticks[ticks.length - 1] ?? 1;

  // Where a point sits across, and where a value sits up.
  const lastIndex = Math.max(points.length - 1, 1);
  function xFor(index: number): number {
    return margin.left + (index / lastIndex) * drawingWidth;
  }
  function yFor(value: number): number {
    return drawingBottom - (value / scaleTop) * drawingHeight;
  }

  // Show every date, or every second, third and so on, so they don't overlap.
  // They are counted back from the last point, so the newest day always has
  // its date (see the date labels below).
  const datesThatFit = Math.max(2, Math.floor(drawingWidth / minimumDateSpacing));
  let dateEvery = Math.ceil(points.length / datesThatFit);

  // The 30-day view: when 8 or more dates fit, show every 4th, so the dates
  // read Nov 14, Nov 18 ... Dec 8, Dec 12.
  if (points.length === 30 && datesThatFit >= 8) {
    dateEvery = 4;
  }

  // The SVG path for one line: move to the first point, then a line to each next one.
  function linePath(seriesKey: PerformanceSeriesKey): string {
    return points
      .map((point, index) => {
        let command = "L";
        if (index === 0) {
          command = "M";
        }
        return `${command}${xFor(index)},${yFor(point[seriesKey])}`;
      })
      .join(" ");
  }

  // Find the nearest point to the pointer, across the chart.
  function handlePointerMove(event: PointerEvent<SVGSVGElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    const pointerX = event.clientX - box.left;
    const share = (pointerX - margin.left) / drawingWidth;
    const nearest = Math.round(share * lastIndex);
    setHoveredIndex(Math.min(Math.max(nearest, 0), points.length - 1));
  }

  const hoveredPoint = hoveredIndex === null ? undefined : points[hoveredIndex];

  // The tooltip sits beside the crosshair: to its right on the left half of
  // the chart, and to its left on the right half, so it never leaves the card.
  let tooltipPosition: CSSProperties = {};
  if (hoveredIndex !== null) {
    const crosshairX = xFor(hoveredIndex);
    if (crosshairX < width / 2) {
      tooltipPosition = { left: crosshairX + 12 };
    } else {
      tooltipPosition = { right: width - crosshairX + 12 };
    }
  }

  return (
    <div ref={wrapperRef} className={wrapperStyles}>
      <svg
        width={width}
        height={plotHeight}
        role="img"
        aria-label={description}
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setHoveredIndex(null)}
      >
        {/* Grid lines and side numbers: 1px solid, in the page's faint
            border colour, so they sit behind the data (CH6). */}
        {ticks.map((tick) => (
          <g key={tick}>
            <line
              x1={margin.left}
              x2={width - margin.right}
              y1={yFor(tick)}
              y2={yFor(tick)}
              stroke="var(--color-border)"
              strokeWidth={1}
              shapeRendering="crispEdges"
            />
            <text
              x={margin.left - 10}
              y={yFor(tick)}
              textAnchor="end"
              dominantBaseline="middle"
              className={axisLabelStyles}
            >
              {formatCount(tick)}
            </text>
          </g>
        ))}

        {/* Dates underneath, centred on their points. Counted back from the
            last point: the last one always shows, then every dateEvery-th
            before it. */}
        {points.map((point, index) => {
          const stepsBeforeLast = points.length - 1 - index;
          if (stepsBeforeLast % dateEvery !== 0) {
            return null;
          }
          return (
            <text
              key={point.label}
              x={xFor(index)}
              y={plotHeight - 6}
              textAnchor="middle"
              className={axisLabelStyles}
            >
              {point.label}
            </text>
          );
        })}

        {/* The crosshair: a thin grey line through the hovered point. */}
        {hoveredIndex !== null && (
          <line
            x1={xFor(hoveredIndex)}
            x2={xFor(hoveredIndex)}
            y1={margin.top}
            y2={drawingBottom}
            stroke="var(--color-muted-foreground)"
            strokeWidth={1}
            shapeRendering="crispEdges"
          />
        )}

        {/* The lines: 2px with round ends and corners (CH6). */}
        {performanceSeries.map((series) => (
          <path
            key={series.key}
            d={linePath(series.key)}
            fill="none"
            stroke={series.colour}
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ))}

        {/* 8px dots on the hovered point, with a 2px white ring so they
            stand out where the lines are close (CH6). */}
        {hoveredPoint !== undefined &&
          hoveredIndex !== null &&
          performanceSeries.map((series) => (
            <circle
              key={series.key}
              cx={xFor(hoveredIndex)}
              cy={yFor(hoveredPoint[series.key])}
              r={4}
              fill={series.colour}
              stroke="var(--color-surface)"
              strokeWidth={2}
            />
          ))}
      </svg>

      {/* Seen only: screen readers get the same figures from the table view. */}
      {hoveredPoint !== undefined && (
        <div aria-hidden="true" className={tooltipStyles} style={tooltipPosition}>
          <p className={tooltipTitleStyles}>{hoveredPoint.fullLabel}</p>
          {performanceSeries.map((series) => (
            <p key={series.key} className={tooltipRowStyles}>
              <span
                className={tooltipMarkerStyles}
                style={{ backgroundColor: series.colour }}
              />
              {series.label}
              <span className={tooltipValueStyles}>
                {formatCount(hoveredPoint[series.key])}
              </span>
            </p>
          ))}
        </div>
      )}
    </div>
  );
}
