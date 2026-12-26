import { Checkbox } from "@/components/ui/Checkbox";
import type { WebsiteChoice } from "@/lib/website-editor";

// Choosing which collections or products the homepage shows (17.11): a tick
// box for each. Ticked ones show in the order they were ticked, with their
// place beside the name. At the most allowed, the others turn off.
//
// Server Component: no state. The homepage form keeps the choice.

type FeaturedPickerProps = {
  /** e.g. "Collections". */
  title: string;
  choices: WebsiteChoice[];
  chosenSlugs: string[];
  onChange: (slugs: string[]) => void;
  largestCount: number;
  /** Shown when there is nothing to choose from. */
  emptyText: string;
};

// ── Styles ───────────────────────────────────────────────────

const titleStyles = "text-sm font-medium text-foreground";
const countStyles = "mt-1 text-sm text-muted-foreground";
const gridStyles = "mt-2 grid gap-x-6 sm:grid-cols-2";
const placeStyles = "ml-2 text-sm text-muted-foreground";

export function FeaturedPicker({
  title,
  choices,
  chosenSlugs,
  onChange,
  largestCount,
  emptyText,
}: FeaturedPickerProps) {
  // Only those still in the store: one may have been removed or hidden.
  const chosen = chosenSlugs.filter((slug) => choices.some((choice) => choice.slug === slug));
  const isFull = chosen.length >= largestCount;

  function toggle(slug: string) {
    if (chosen.includes(slug)) {
      onChange(chosen.filter((other) => other !== slug));
    } else {
      onChange([...chosen, slug]);
    }
  }

  return (
    <fieldset>
      <legend className={titleStyles}>{title}</legend>
      {choices.length === 0 && <p className={countStyles}>{emptyText}</p>}
      {choices.length > 0 && (
        <>
          <p role="status" className={countStyles}>
            {chosen.length} of {largestCount} chosen. They show in the order you tick them.
          </p>
          <div className={gridStyles}>
            {choices.map((choice) => {
              const place = chosen.indexOf(choice.slug) + 1;
              return (
                <Checkbox
                  key={choice.slug}
                  label={
                    <>
                      {choice.name}
                      {place > 0 && <span className={placeStyles}>Place {place}</span>}
                    </>
                  }
                  checked={place > 0}
                  disabled={place === 0 && isFull}
                  onChange={() => toggle(choice.slug)}
                />
              );
            })}
          </div>
        </>
      )}
    </fieldset>
  );
}
