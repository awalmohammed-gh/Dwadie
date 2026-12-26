// A stand-in for the browser's storage, for the logic tests, which run
// without a browser.

/** Puts a storage holding `saved` where the code looks for it. */
export function fakeStorage(saved: Record<string, string> = {}, isFull = false) {
  const kept = new Map(Object.entries(saved));
  const localStorage = {
    getItem: (key: string) => kept.get(key) ?? null,
    setItem: (key: string, value: string) => {
      if (isFull) {
        throw new Error("The storage is full");
      }
      kept.set(key, value);
    },
  };
  Object.assign(globalThis, { window: { localStorage } });
  return kept;
}
