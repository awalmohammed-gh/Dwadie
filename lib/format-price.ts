// Price formatting (3.35, 17.24).

// Digits in groups of three and always two decimals: 1290 → "1,290.00". One
// fixed locale, so the server and the browser always print the same.
const cedisAndPesewas = new Intl.NumberFormat("en-GB", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/** Writes an amount in Ghana cedis, always with two decimals (17.24):
    248 → "GH₵248.00", 1290 → "GH₵1,290.00", 24.5 → "GH₵24.50". */
export function formatCedis(amount: number): string {
  return `GH₵${cedisAndPesewas.format(amount)}`;
}
