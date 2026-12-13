// Price formatting (3.35).

/** Writes an amount in Ghana cedis (SST2, SST5).
    Whole cedis show without decimals: 248 → "GH₵248".
    Anything else shows two decimals: 24.5 → "GH₵24.50". */
export function formatCedis(amount: number): string {
  if (Number.isInteger(amount)) {
    return `GH₵${amount}`;
  }
  return `GH₵${amount.toFixed(2)}`;
}
