// Shared TypeScript types: only types used by more than one file (rule N7, decision TY5).
// A type used by a single component stays in that component's file.
// Types only: this file adds no code to the browser.

// Button (2.1). Used by Button.tsx and the component preview page.
export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "destructive";

// ButtonLink (2.1b). Used by ButtonLink.tsx and the component preview page.
export type ButtonLinkVariant = "primary" | "secondary" | "outline" | "ghost";
