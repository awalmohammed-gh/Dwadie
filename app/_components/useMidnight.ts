"use client";

// The time until midnight in Ghana, for "Today's Deals" (17.42). Ghana uses
// UTC all year, so days are counted in whole days since 1 January 1970 (UTC).
//
// On the server there is no "now" to agree on. The first render uses the
// values below, and the browser switches to the real ones straight after
// loading, so the server and browser HTML are the same.

import { useSyncExternalStore } from "react";

const secondsPerDay = 86_400;

function readSecond() {
  return Math.floor(Date.now() / 1000);
}

function readDay() {
  return Math.floor(readSecond() / secondsPerDay);
}

function everySecond(onChange: () => void) {
  const timer = window.setInterval(onChange, 1000);
  return () => window.clearInterval(timer);
}

/** Today's number. It changes at midnight, also on a page left open. */
export function useDay(): number {
  return useSyncExternalStore(everySecond, readDay, () => 0);
}

/** Seconds left today, counting down. Undefined until the browser knows. */
export function useSecondsToMidnight(): number | undefined {
  const second = useSyncExternalStore<number | undefined>(everySecond, readSecond, () => undefined);
  if (second === undefined) {
    return undefined;
  }
  return secondsPerDay - (second % secondsPerDay);
}
