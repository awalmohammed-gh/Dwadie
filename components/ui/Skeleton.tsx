// Two object types (SKT2), so TypeScript rejects `lines` on a rectangle or circle
// instead of silently ignoring it.
type SkeletonProps =
  // Text: one or more lines.
  | {
      shape?: "text";
      /** Number of lines. Defaults to 1. */
      lines?: number;
      /** Width and layout, e.g. "w-1/2". */
      className?: string;
    }
  // Rectangle or circle: one shape, sized by className.
  | {
      shape: "rect" | "circle";
      lines?: never;
      /** Required size (SKT3), e.g. "h-40 w-full" or "size-10". There is no default size. */
      className?: string;
    };

// ── Styles ───────────────────────────────────────────────────

// Grey placeholder that pulses (SK2, SK3). block: <span> is used instead of <div>
// so a skeleton is also allowed inside a paragraph or a button (SKT1).
// The transparent border becomes an outline in Windows high contrast,
// where backgrounds are removed (SK5).
const skeletonBase = "block bg-border animate-pulse border border-transparent";

// Corners for each shape (SK1).
const shapeStyles: Record<"text" | "rect" | "circle", string> = {
  text: "h-4 rounded", // one 16px line, 4px corners
  rect: "rounded-xl", // 12px corners, like cards
  circle: "rounded-full shrink-0",
};

// Text lines: 8px apart, so 16px bars match 16px text on 24px lines.
const textWrapperStyles = "flex flex-col gap-2";

// The last of several lines is shorter (60%), like the end of a paragraph.
const shortLastLine = "w-3/5";

// Turns any number into a whole number of at least 1 (0 → 1, 2.5 → 2).
function toLineCount(lines: number): number {
  // NaN or Infinity is not a usable count (Infinity would crash Array.from).
  if (!Number.isFinite(lines)) {
    return 1;
  }
  const wholeNumber = Math.floor(lines);
  if (wholeNumber < 1) {
    return 1;
  }
  return wholeNumber;
}

export function Skeleton(props: SkeletonProps) {
  const shape = props.shape ?? "text";

  // Rectangle or circle: a single shape, sized by className (SKT3).
  if (shape !== "text") {
    const shapeClasses = [skeletonBase, shapeStyles[shape], props.className]
      .filter(Boolean)
      .join(" ");
    // aria-hidden: placeholders are hidden from screen readers (SK4).
    return <span aria-hidden="true" className={shapeClasses} />;
  }

  // Text: one bar per line.
  const lineCount = toLineCount(props.lines ?? 1);
  const lineNumbers = Array.from({ length: lineCount }, (_, index) => index);

  const wrapperClasses = [textWrapperStyles, props.className]
    .filter(Boolean)
    .join(" ");

  return (
    <span aria-hidden="true" className={wrapperClasses}>
      {lineNumbers.map((lineNumber) => {
        const isLastLine = lineNumber === lineCount - 1;
        const lineClasses = [skeletonBase, shapeStyles.text];
        if (lineCount > 1 && isLastLine) {
          lineClasses.push(shortLastLine);
        }
        return <span key={lineNumber} className={lineClasses.join(" ")} />;
      })}
    </span>
  );
}
