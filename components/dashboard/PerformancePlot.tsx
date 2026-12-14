"use client";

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

const plotHeight = 220;
const margin = { top: 14, right: 24, bottom: 28, left: 38 };
const minimumDateSpacing = 66;

function roundStep(roughStep: number): number {
  const powerOfTen = 10 ** Math.floor(Math.log10(roughStep));
  const leading = roughStep / powerOfTen;

  if (leading <= 1) return powerOfTen;
  if (leading <= 2) return 2 * powerOfTen;
  if (leading <= 5) return 5 * powerOfTen;
  return 10 * powerOfTen;
}

function sideTicks(highestValue: number): number[] {
  const step = roundStep(Math.max(highestValue, 1) / 3);
  const top = Math.ceil(highestValue / step) * step;

  const ticks: number[] = [];
  for (let value = 0; value <= top; value += step) {
    ticks.push(value);
  }
  return ticks;
}

export function PerformancePlot({ points, description }: PerformancePlotProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (wrapper === null) return;

    const observer = new ResizeObserver(() => {
      setWidth(wrapper.clientWidth);
    });
    observer.observe(wrapper);
    return () => observer.disconnect();
  }, []);

  if (width === 0) {
    return (
      <div
        ref={wrapperRef}
        className="relative w-full"
        style={{ height: plotHeight }}
      />
    );
  }

  const drawingWidth = width - margin.left - margin.right;
  const drawingHeight = plotHeight - margin.top - margin.bottom;
  const drawingBottom = margin.top + drawingHeight;

  const allValues = points.flatMap((point) => [
    point.storeViews,
    point.productViews,
  ]);
  const ticks = sideTicks(Math.max(...allValues));
  const scaleTop = ticks[ticks.length - 1] ?? 1;

  const lastIndex = Math.max(points.length - 1, 1);
  function xFor(index: number): number {
    return margin.left + (index / lastIndex) * drawingWidth;
  }
  function yFor(value: number): number {
    return drawingBottom - (value / scaleTop) * drawingHeight;
  }

  const datesThatFit = Math.max(
    2,
    Math.floor(drawingWidth / minimumDateSpacing),
  );
  const dateEvery =
    points.length === 29 && datesThatFit >= 8
      ? 4
      : Math.ceil(points.length / datesThatFit);

  function linePath(seriesKey: PerformanceSeriesKey): string {
    return points
      .map((point, index) => {
        const command = index === 0 ? "M" : "L";
        return `${command}${xFor(index)},${yFor(point[seriesKey])}`;
      })
      .join(" ");
  }

  function handlePointerMove(event: PointerEvent<SVGSVGElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    const pointerX = event.clientX - box.left;
    const share = (pointerX - margin.left) / drawingWidth;
    const nearest = Math.round(share * lastIndex);
    setHoveredIndex(Math.min(Math.max(nearest, 0), points.length - 1));
  }

  const hoveredPoint =
    hoveredIndex === null ? undefined : points[hoveredIndex];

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
    <div ref={wrapperRef} className="relative w-full">
      <svg
        width={width}
        height={plotHeight}
        role="img"
        aria-label={description}
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setHoveredIndex(null)}
      >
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
              className="fill-muted-foreground text-[11.5px]"
            >
              {formatCount(tick)}
            </text>
          </g>
        ))}

        {points.map((point, index) => {
          if (index % dateEvery !== 0) {
            return null;
          }
          return (
            <text
              key={point.label}
              x={xFor(index)}
              y={plotHeight - 6}
              textAnchor="middle"
              className="fill-muted-foreground text-[11.5px]"
            >
              {point.label}
            </text>
          );
        })}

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

      {hoveredPoint !== undefined && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-2 z-10 min-w-36 rounded-lg border border-border bg-surface px-3 py-2 text-xs text-foreground shadow-[0_8px_24px_rgb(23_34_30/0.12)]"
          style={tooltipPosition}
        >
          <p className="mb-1 font-semibold">{hoveredPoint.fullLabel}</p>
          {performanceSeries.map((series) => (
            <p key={series.key} className="flex items-center gap-2">
              <span
                className="h-0.75 w-3 shrink-0 rounded-full"
                style={{ backgroundColor: series.colour }}
              />
              {series.label}
              <span className="ml-auto pl-3 font-semibold tabular-nums">
                {formatCount(hoveredPoint[series.key])}
              </span>
            </p>
          ))}
        </div>
      )}
    </div>
  );
}
