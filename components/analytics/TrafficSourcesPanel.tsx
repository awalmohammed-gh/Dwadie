import { useId } from "react";
import { TrafficSourceItem } from "@/components/analytics/TrafficSourceItem";
import type { TrafficSource } from "@/lib/analytics";

// Where storefront visitors came from in the chosen period (14.10): a
// white card with a heading and one source item (14.9) per place Dwadie
// can recognise: WhatsApp, the Dwadie marketplace, Instagram, Facebook and
// search engines. Everything else, including apps that hide where a link
// was opened from, counts as "Direct and other"; a short note says so.
//
// Server Component: no state.

type TrafficSourcesPanelProps = {
  sources: TrafficSource[];
  /** e.g. "Last 30 days", for the line under the heading. */
  periodLabel: string;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

const cardStyles = "rounded-xl border border-border bg-surface p-5 sm:p-6";
const titleStyles = "font-heading text-lg font-semibold text-foreground";
const descriptionStyles = "mt-0.5 text-[13px] text-muted-foreground";

// The sources one under another, 16px apart, 20px under the heading.
const listStyles = "mt-5 space-y-4";

// The note under the list: 12px grey, 20px above.
const noteStyles = "mt-5 text-xs text-muted-foreground";

export function TrafficSourcesPanel({ sources, periodLabel, className }: TrafficSourcesPanelProps) {
  const headingId = useId();
  const cardClasses = [cardStyles, className].filter(Boolean).join(" ");

  return (
    <section aria-labelledby={headingId} className={cardClasses}>
      <h2 id={headingId} className={titleStyles}>
        Traffic sources
      </h2>
      <p className={descriptionStyles}>
        Where storefront visitors came from, {periodLabel.toLowerCase()}.
      </p>

      {/* role list keeps it a list in Safari, where the bullets are off. */}
      <ul role="list" className={listStyles}>
        {sources.map((source) => (
          <TrafficSourceItem key={source.key} label={source.label} percent={source.percent} />
        ))}
      </ul>

      <p className={noteStyles}>
        Some apps don&apos;t share where a link was opened from. Those visits count as
        &quot;Direct and other&quot;.
      </p>
    </section>
  );
}
