/** Two letters for a store without a logo: the first letters of its first two
    words ("Ama's Fashion" → "AF"), or the first two letters of a one-word
    name. Punctuation such as the apostrophe is dropped first. "S" (for store)
    if nothing is left. */
export function storeInitials(name: string): string {
  const [first, second] = name
    .replace(/[^a-zA-Z0-9\s]/g, "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (!first) return "S";
  if (!second) return first.slice(0, 2).toUpperCase();
  return `${first.charAt(0)}${second.charAt(0)}`.toUpperCase();
}
