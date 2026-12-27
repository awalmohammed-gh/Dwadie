// A question with two answers on an Artisan store's order card (17.55), side by
// side: "For me" or "It's a gift". The chosen one has the store's colour around
// it and a filled mark.
//
// Used inside ArtisanCheckout, a Client Component.

type ArtisanChoiceProps<Answer extends string> = {
  name: string;
  /** The id of the heading that asks the question. */
  labelledBy: string;
  answers: { value: Answer; label: string }[];
  chosen: Answer;
  onChoose: (value: Answer) => void;
};

// ── Styles ───────────────────────────────────────────────────

const answerStyles =
  "group flex min-h-13 cursor-pointer items-center gap-3 rounded-lg border border-[#8b8371] bg-store-page " +
  "px-4 py-2.5 text-base leading-5 transition-colors duration-150 hover:border-foreground/70 " +
  "max-sm:gap-2 max-sm:px-3 max-sm:text-[15px] " +
  "has-checked:border-store-action has-checked:bg-store-action-soft has-checked:font-semibold " +
  "has-checked:shadow-[inset_0_0_0_1px_var(--color-store-action)] " +
  "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-store-action";

const markStyles =
  "size-4.5 shrink-0 rounded-full border border-[#8b8371] bg-surface " +
  "group-has-checked:border-[5px] group-has-checked:border-store-action";

export function ArtisanChoice<Answer extends string>({
  name,
  labelledBy,
  answers,
  chosen,
  onChoose,
}: ArtisanChoiceProps<Answer>) {
  return (
    <div role="radiogroup" aria-labelledby={labelledBy} className="mt-4 grid grid-cols-2 gap-3 sm:gap-5">
      {answers.map(({ value, label }) => (
        <label key={value} className={answerStyles}>
          <input
            type="radio"
            name={name}
            value={value}
            checked={chosen === value}
            onChange={() => onChoose(value)}
            className="sr-only"
          />
          <span aria-hidden="true" className={markStyles} />
          {label}
        </label>
      ))}
    </div>
  );
}
