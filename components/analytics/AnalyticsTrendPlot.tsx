"use client";

// The drawing inside the trend chart (part of 14.6): one 2px green line
// over time, faint grid lines, numbers up the side, dates underneath, a dot
// on the newest point, and a crosshair with a tooltip on hover.
//
// Built the same way as the overview's chart drawing (PerformancePlot,
// 7.19), for one figure at a time. One line, so there is no legend: the
// card's heading names it.
//
// Client Component: it measures its own width, so the text is never
// stretched, and remembers which point the pointer is over. The tooltip is
// a convenience only: every figure is also in the table view.

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { analyticsGreen, type AnalyticsMetricKey } from "@/lib/analytics";
import type { AnalyticsPoint } from "@/lib/shop-figures";
import { formatCount } from "@/lib/dashboard";

type AnalyticsTrendPlotProps = {
  points: AnalyticsPoint[];
  /** Which figure to draw. */
  metricKey: AnalyticsMetricKey;
  /** The word after a number in the tooltip, e.g. "views". */
  unit: string;
  /** Read to screen readers, e.g. "Storefront views, last 30 days". */
  description: string;
};

// ── Sizes ────────────────────────────────────────────────────

// 240px tall. The table view uses the same height (h-60).
const plotHeight = 240;

// Room around the drawing for the labels: numbers on the left, dates
// underneath, and half of the last date on the right.
const margin = { top: 14, right: 24, bottom: 28, left: 42 };

// Dates are at least this far apart, so they never overlap.
const minimumDateSpacing = 66;

// ── Styles ───────────────────────────────────────────────────

// relative: the tooltip is placed against this box. touch-none is not set,
// so a finger can still scroll the page across the chart.
const wrapperStyles = "relative w-full";

// 11.5px grey axis labels, as on the overview.
const axisLabelStyles = "fill-muted-foreground text-[11.5px]";

// The tooltip: a small white card with a soft shadow. Clicks pass through.
const tooltipStyles =
  "pointer-events-none absolute top-2 z-10 min-w-32 rounded-lg border border-border " +
  "bg-surface px-3 py-2 text-xs text-foreground shadow-[0_8px_24px_rgb(23_34_30/0.12)]";
const tooltipTitleStyles = "mb-1 font-semibold";
const tooltipValueStyles = "font-semibold tabular-nums";

// ── Scale helpers ────────────────────────────────────────────

/** A round step for the side numbers: 1, 2 or 5 times a power of ten, so
    they read 0, 100, 200 rather than 0, 94, 188 (as on the overview). */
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

/** The side numbers, from 0 to just above the highest value, in about 4
    steps. Small figures never get steps under 1. */
function sideTicks(highestValue: number): number[] {
  const step = Math.max(1, roundStep(Math.max(highestValue, 1) / 4));
  const top = Math.max(Math.ceil(highestValue / step) * step, step);

  const ticks: number[] = [];
  for (let value = 0; value <= top; value += step) {
    ticks.push(value);
  }
  return ticks;
}

export function AnalyticsTrendPlot({ points, metricKey, unit, description }: AnalyticsTrendPlotProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);

  // The chart's width in pixels. 0 until measured in the browser.
  const [width, setWidth] = useState(0);

  // The point under the pointer, or null.
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Measure the width now and whenever it changes.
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

  const values = points.map((point) => point[metricKey]);
  const ticks = sideTicks(Math.max(...values));
  const scaleTop = ticks[ticks.length - 1] ?? 1;

  const lastIndex = Math.max(points.length - 1, 1);
  function xFor(index: number): number {
    return margin.left + (index / lastIndex) * drawingWidth;
  }
  function yFor(value: number): number {
    return drawingBottom - (value / scaleTop) * drawingHeight;
  }

  // Show every date, or every second, third and so on, counted back from
  // the newest, so the newest always has its date.
  const datesThatFit = Math.max(2, Math.floor(drawingWidth / minimumDateSpacing));
  let dateEvery = Math.ceil(points.length / datesThatFit);
  // The 30 day view: every 4th when 8 fit, as on the overview.
  if (points.length === 30 && datesThatFit >= 8) {
    dateEvery = 4;
  }

  // The line: move to the first point, then a line to each next one.
  const linePath = points
    .map((point, index) => {
      let command = "L";
      if (index === 0) {
        command = "M";
      }
      return `${command}${xFor(index)},${yFor(point[metricKey])}`;
    })
    .join(" ");

  // The nearest point to the pointer, across the chart.
  function handlePointerMove(event: PointerEvent<SVGSVGElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    const share = (event.clientX - box.left - margin.left) / drawingWidth;
    const nearest = Math.round(share * lastIndex);
    setHoveredIndex(Math.min(Math.max(nearest, 0), points.length - 1));
  }

  const newestIndex = points.length - 1;
  const newestPoint = points[newestIndex];

  let hoveredPoint: AnalyticsPoint | undefined;
  if (hoveredIndex !== null) {
    hoveredPoint = points[hoveredIndex];
  }

  // The tooltip sits beside the crosshair, on whichever side keeps it in
  // the card.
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
        {/* Grid lines and side numbers: 1px solid, in the faint border
            colour, behind the line. */}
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

        {/* Dates underneath, centred on their points. */}
        {points.map((point, index) => {
          const stepsBeforeLast = newestIndex - index;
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

        {/* The line: 2px green with round ends and corners. */}
        <path
          d={linePath}
          fill="none"
          stroke={analyticsGreen}
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* An 8px dot on the newest point, or on the hovered one, with a
            2px white ring so it stands out from the line. */}
        {newestPoint !== undefined && hoveredIndex === null && (
          <circle
            cx={xFor(newestIndex)}
            cy={yFor(newestPoint[metricKey])}
            r={4}
            fill={analyticsGreen}
            stroke="var(--color-surface)"
            strokeWidth={2}
          />
        )}
        {hoveredPoint !== undefined && hoveredIndex !== null && (
          <circle
            cx={xFor(hoveredIndex)}
            cy={yFor(hoveredPoint[metricKey])}
            r={4}
            fill={analyticsGreen}
            stroke="var(--color-surface)"
            strokeWidth={2}
          />
        )}
      </svg>

      {/* Seen only: screen readers get the figures from the table view. */}
      {hoveredPoint !== undefined && (
        <div aria-hidden="true" className={tooltipStyles} style={tooltipPosition}>
          <p className={tooltipTitleStyles}>{hoveredPoint.fullLabel}</p>
          <p>
            <span className={tooltipValueStyles}>{formatCount(hoveredPoint[metricKey])}</span> {unit}
          </p>
        </div>
      )}
    </div>
  );
}
