// The colours vendors name on their products, e.g. "Burgundy", and the colour
// of the dot drawn beside each name. A name that isn't here still works: its
// dot stays plain, and the name is always written beside it.

const dotColours: Record<string, string> = {
  black: "#202020",
  white: "#ffffff",
  ivory: "#f6f1e7",
  cream: "#efe3cf",
  beige: "#d8cfc4",
  sand: "#d9c2a0",
  brown: "#6b4423",
  tan: "#b68655",
  gold: "#c89b3c",
  yellow: "#e0a82e",
  orange: "#d2691e",
  red: "#9e2a2b",
  burgundy: "#783143",
  wine: "#722f37",
  green: "#2f5d3a",
  emerald: "#17643b",
  denim: "#4d6d94",
  blue: "#1e3a8a",
  navy: "#14253b",
  purple: "#5b3a78",
  pink: "#d8a6a1",
  grey: "#8a8d8f",
  gray: "#8a8d8f",
  silver: "#c0c3c7",
};

/** The dot for a colour's name, or undefined when the name isn't known. */
export function dotColourFor(name: string): string | undefined {
  return dotColours[name.trim().toLowerCase()];
}

/** The colours in one answer: "White/Burgundy" and "White and burgundy" are
    both ["White", "Burgundy"]. */
export function coloursIn(answer: string): string[] {
  return answer
    .split(/\s*(?:[/,&+]|\band\b)\s*/i)
    .map((name) => name.trim())
    .filter((name) => name !== "")
    .map((name) => name.charAt(0).toUpperCase() + name.slice(1).toLowerCase());
}
