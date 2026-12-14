import { useSyncExternalStore } from "react";

// The greeting at the top of the dashboard: "Good morning", "Good afternoon"
// or "Good evening", from the vendor's own clock.
//
// The page is built on the server ahead of time, where the vendor's time is
// unknown, so the server version says "Hello". Once the page is running in
// the browser it switches to the greeting for the device's hour. The hour is
// checked once a minute, so a page left open moves on from "Good morning".
//
// A React hook, used by the dashboard's Client Component.

// How often to look at the clock again: once a minute.
const clockCheckMs = 60 * 1000;

// Calls onHourMaybeChanged every minute until the page stops listening.
function listenToClock(onHourMaybeChanged: () => void) {
  const timer = setInterval(onHourMaybeChanged, clockCheckMs);
  return () => clearInterval(timer);
}

// In the browser: the device's hour, 0 to 23.
function readHour(): number | null {
  return new Date().getHours();
}

// On the server: no hour, because the vendor's time is unknown there.
function readNoHour(): number | null {
  return null;
}

/** The greeting word for an hour of the day, or "Hello" when the hour is
    unknown. Morning from 5am, afternoon from noon, evening from 5pm until
    5am the next day. */
export function greetingForHour(hour: number | null): string {
  if (hour === null) {
    return "Hello";
  }
  if (hour >= 5 && hour < 12) {
    return "Good morning";
  }
  if (hour >= 12 && hour < 17) {
    return "Good afternoon";
  }
  return "Good evening";
}

export function useTimeOfDayGreeting(): string {
  const hour = useSyncExternalStore(listenToClock, readHour, readNoHour);
  return greetingForHour(hour);
}
