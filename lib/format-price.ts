// Price formatting (3.35).

// Digits in groups of three: 1290 → "1,290". One fixed locale, so the server
// and the browser always print the same.
const wholeCedis = new Intl.NumberFormat("en-GB");
const cedisAndPesewas = new Intl.NumberFormat("en-GB", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/** Writes an amount in Ghana cedis (SST2, SST5).
    Whole cedis show without decimals: 248 → "GH₵248", 1290 → "GH₵1,290".
    Anything else shows two decimals: 24.5 → "GH₵24.50". */
export function formatCedis(amount: number): string {
  if (Number.isInteger(amount)) {
    return `GH₵${wholeCedis.format(amount)}`;
  }
  return `GH₵${cedisAndPesewas.format(amount)}`;
}
