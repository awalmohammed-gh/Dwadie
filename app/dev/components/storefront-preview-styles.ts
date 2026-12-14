// Styles shared by the Phase 10 previews (StorefrontPreviews and
// StorefrontInteractivePreviews). Preview only.
//
// The same look as the preview page's phase headings and its
// PreviewSection. A Next.js page file can't export extra things, so the few
// styles are repeated here rather than shared with page.tsx.

export const phaseHeadingStyles =
  "mt-16 border-t-2 border-primary pt-6 text-2xl font-bold text-foreground";
export const sectionStyles = "mt-10 border-t border-border pt-8";
export const sectionTitleStyles = "text-xl font-semibold text-foreground";
export const sectionDescriptionStyles = "mt-1 text-sm text-muted-foreground";

// The cases side by side on wide screens, stacked on phones.
export const casesGrid = "mt-6 grid gap-4 sm:grid-cols-2";

// Each case on a white strip.
export const caseStrip =
  "flex flex-col gap-2 rounded-xl border border-border bg-surface px-4 py-3";
export const caseLabelStyles = "text-xs text-muted-foreground";

// A whole-width example, such as a header or a footer, in a bordered frame
// that clips it to rounded corners.
export const wideFrame =
  "mt-6 overflow-hidden rounded-xl border border-border bg-surface";

// What the preview last did, e.g. "Chosen: Fashion". Preview only.
export const previewNoteStyles = "mt-3 text-sm text-muted-foreground";
