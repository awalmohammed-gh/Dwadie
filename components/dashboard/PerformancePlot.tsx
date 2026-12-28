"use client";

// The drawing inside the performance chart (part of 7.19): a 220px tall bar
// chart (18.7) with a pair of bars for each day, 5 days or week, faint grid
// lines and labelled axes. Pointing at a pair, or tapping it, shows its
// figures.
//
// Client Component: it measures its own width, so the text is never
// stretched, and remembers which pair the pointer is on.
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
import { formatCount, performanceSeries } from "@/lib/dashboard";
import type { PerformancePoint } from "@/lib/shop-figures";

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
const margin = { top: 14, right: 4, bottom: 28, left: 46 };

// Half the width of a date, so the last one can be kept inside the chart.
const halfDateWidth = 20;

// Dates are at least this far apart, so they never overlap.
const minimumDateSpacing = 46;

// A bar is at most 24px wide, with 2px of white between the two of a pair.
// A pair fills at most 70% of its place, so the pairs stand apart.
const widestBar = 24;
const gapInPair = 2;
const pairShare = 0.7;

// The bars' top corners. The bottom stands square on the zero line.
const barCorner = 4;

// ── Styles ───────────────────────────────────────────────────

// relative: the tooltip is placed against this box.
const wrapperStyles = "relative w-full";

// 11.5px grey axis labels.
const axisLabelStyles = "fill-muted-foreground text-[11.5px]";

// The tooltip: a small white card with a soft shadow, above the chart.
// pointer-events-none lets the pointer keep moving over the chart under it.
const tooltipStyles =
  "pointer-events-none absolute top-2 z-10 min-w-36 rounded-lg whitespace-nowrap border border-border " +
  "bg-surface px-3 py-2 text-xs text-foreground shadow-[0_8px_24px_rgb(23_34_30/0.12)]";

const tooltipTitleStyles = "mb-1 font-semibold";
const tooltipRowStyles = "flex items-center gap-2";
const tooltipValueStyles = "ml-auto pl-3 font-semibold tabular-nums";
const tooltipMarkerStyles = "size-2.5 shrink-0 rounded-[3px]";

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

// ── Bar shape ────────────────────────────────────────────────

// The SVG path of one bar, from the zero line up, round at the top.
function barPath(left: number, top: number, width: number, bottom: number): string {
  const corner = Math.min(barCorner, width / 2, bottom - top);
  const right = left + width;
  return [
    `M${left},${bottom}`,
    `V${top + corner}`,
    `Q${left},${top} ${left + corner},${top}`,
    `H${right - corner}`,
    `Q${right},${top} ${right},${top + corner}`,
    `V${bottom}Z`,
  ].join(" ");
}

// ── Component ────────────────────────────────────────────────

export function PerformancePlot({ points, description }: PerformancePlotProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);

  // The chart's width in pixels. 0 until it has been measured in the browser.
  const [width, setWidth] = useState(0);

  // The pair under the pointer, or undefined when the pointer is elsewhere.
  // Another period has other points, so an old pair is then no longer found.
  const [chosenPoint, setChosenPoint] = useState<PerformancePoint>();
  const hoveredIndex = points.findIndex((point) => point === chosenPoint);
  const hoveredPoint = points[hoveredIndex];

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

  // The highest bar sets the side scale.
  const allValues = points.flatMap((point) => [point.storeViews, point.productViews]);
  const ticks = sideTicks(Math.max(...allValues));
  const scaleTop = ticks[ticks.length - 1] ?? 1;

  // Every pair has an equal place across, and its bars stand in the middle.
  const placeWidth = drawingWidth / points.length;
  const barWidth = Math.min(widestBar, (placeWidth * pairShare - gapInPair) / 2);
  const pairWidth = barWidth * 2 + gapInPair;

  // The middle of a pair's place, and where a value sits up.
  function xFor(index: number): number {
    return margin.left + (index + 0.5) * placeWidth;
  }
  function yFor(value: number): number {
    return drawingBottom - (value / scaleTop) * drawingHeight;
  }

  // Show every date, or every second, third and so on, so they don't overlap.
  // They are counted back from the last pair, so the newest always has its
  // date (see the date labels below).
  const datesThatFit = Math.max(2, Math.floor(drawingWidth / minimumDateSpacing));
  const dateEvery = Math.ceil(points.length / datesThatFit);

  // Find the pair whose place the pointer is in, or the finger tapped.
  function handlePointer(event: PointerEvent<SVGSVGElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    const pointerX = event.clientX - box.left;
    const index = Math.floor((pointerX - margin.left) / placeWidth);
    setChosenPoint(points[Math.min(Math.max(index, 0), points.length - 1)]);
  }

  // A lifted finger also "leaves" the chart: its figures stay to be read.
  function handlePointerLeave(event: PointerEvent<SVGSVGElement>) {
    if (event.pointerType === "mouse") {
      setChosenPoint(undefined);
    }
  }

  // The tooltip sits beside the pair: to its right on the left half of the
  // chart, and to its left on the right half, so it never leaves the card.
  let tooltipPosition: CSSProperties = {};
  if (hoveredPoint !== undefined) {
    const pairMiddle = xFor(hoveredIndex);
    const distance = pairWidth / 2 + 10;
    if (pairMiddle < width / 2) {
      tooltipPosition = { left: pairMiddle + distance };
    } else {
      tooltipPosition = { right: width - pairMiddle + distance };
    }
  }

  return (
    <div ref={wrapperRef} className={wrapperStyles}>
      <svg
        width={width}
        height={plotHeight}
        role="img"
        aria-label={description}
        onPointerDown={handlePointer}
        onPointerMove={handlePointer}
        onPointerLeave={handlePointerLeave}
      >
        {/* The chosen pair's place, in pale green behind everything. */}
        {hoveredPoint !== undefined && (
          <rect
            x={xFor(hoveredIndex) - placeWidth / 2}
            y={margin.top}
            width={placeWidth}
            height={drawingHeight}
            fill="var(--color-primary-soft)"
          />
        )}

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

        {/* Dates underneath, centred on their pairs. Counted back from the
            last pair: the last one always shows, then every dateEvery-th
            before it. */}
        {points.map((point, index) => {
          const stepsBeforeLast = points.length - 1 - index;
          if (stepsBeforeLast % dateEvery !== 0) {
            return null;
          }
          return (
            <text
              key={point.label}
              x={Math.min(xFor(index), width - halfDateWidth)}
              y={plotHeight - 6}
              textAnchor="middle"
              className={axisLabelStyles}
            >
              {point.label}
            </text>
          );
        })}

        {/* The bars: product views on the left of each pair, store visits on
            the right. */}
        {points.map((point, index) => {
          const pairLeft = xFor(index) - pairWidth / 2;
          return performanceSeries.map((series, position) => (
            <path
              key={`${point.label} ${series.key}`}
              d={barPath(
                pairLeft + position * (barWidth + gapInPair),
                yFor(point[series.key]),
                barWidth,
                drawingBottom,
              )}
              fill={series.colour}
            />
          ));
        })}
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
