// The QR code drawing in the share card (3.40, TST6). Server Component.
// It is decorative: the pattern is made up (with the three corner squares a
// real QR code has) and does not scan. Hidden from screen readers.

// The pattern: 17 rows of 17 squares, 1 is dark and 0 is empty.
const qrPattern: number[][] = [
  [1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 1, 1, 1],
  [1, 0, 0, 0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 0, 0, 0, 1],
  [1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1, 1, 0, 1],
  [1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1],
  [1, 0, 1, 1, 1, 0, 1, 0, 0, 1, 1, 0, 1, 1, 1, 0, 1],
  [1, 0, 0, 0, 0, 0, 1, 0, 1, 0, 1, 0, 0, 0, 0, 0, 1],
  [1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 1, 1, 1],
  [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0],
  [1, 0, 1, 1, 0, 1, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1],
  [0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 0, 1, 1, 0, 0],
  [1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 1],
  [1, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 1, 1, 1, 0, 0, 1],
  [1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 1, 1, 0, 1, 1, 0, 1],
  [1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 0, 0, 1, 0, 1, 1, 0],
  [1, 0, 1, 1, 1, 0, 1, 0, 0, 1, 1, 0, 1, 1, 0, 1, 1],
  [1, 0, 0, 0, 0, 0, 1, 0, 1, 0, 1, 1, 0, 0, 1, 0, 1],
  [1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 1],
];

// Where each dark square goes: x is its column, y its row, counted from 0.
type Square = {
  x: number;
  y: number;
};

// Goes through the pattern row by row and lists the dark squares.
function findDarkSquares(): Square[] {
  const squares: Square[] = [];
  qrPattern.forEach((row, y) => {
    row.forEach((cell, x) => {
      if (cell === 1) {
        squares.push({ x, y });
      }
    });
  });
  return squares;
}

// Worked out once, when the file loads, not on every render.
const darkSquares = findDarkSquares();

// ── Styles ───────────────────────────────────────────────────

// White box with a thin border, 8px padding and a tiny shadow. shrink-0
// stops the text beside it squeezing it.
const boxStyles = "shrink-0 rounded-xl border border-border bg-surface p-2 shadow-2xs";
// The drawing: 84px square on phones, 92px from 640px. One unit is one square.
const drawingStyles = "size-21 sm:size-23";
const squareStyles = "fill-foreground";

export function SampleQrCode() {
  return (
    <div aria-hidden="true" className={boxStyles}>
      <svg viewBox="0 0 17 17" className={drawingStyles}>
        {darkSquares.map((square) => (
          <rect
            key={`${square.x}-${square.y}`}
            x={square.x}
            y={square.y}
            width="1"
            height="1"
            className={squareStyles}
          />
        ))}
      </svg>
    </div>
  );
}
