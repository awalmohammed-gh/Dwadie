import { useId } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { sampleStorefrontChecklist } from "@/lib/dashboard";

export function StorefrontChecklistCard() {
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      className="rounded-xl border border-border bg-surface p-5"
    >
      <h2
        id={headingId}
        className="font-heading text-base font-bold text-foreground"
      >
        Storefront checklist
      </h2>
      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
        Complete these essentials to keep your storefront professional.
      </p>

      <ul className="mt-3 divide-y divide-border/75">
        {sampleStorefrontChecklist.map((item) => (
          <li
            key={item.id}
            className="flex items-center justify-between gap-3 py-3"
          >
            <div className="flex min-w-0 items-start gap-2.5">
              {item.completed ? (
                <span
                  aria-hidden="true"
                  className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-surface"
                >
                  <Check className="size-3 stroke-[2.75]" />
                </span>
              ) : (
                <span
                  aria-hidden="true"
                  className="mt-0.5 inline-block size-5 shrink-0 rounded-full border-[1.75px] border-input"
                />
              )}

              <div className="min-w-0">
                <p className="truncate text-[13.5px] font-medium text-foreground">
                  {item.label}
                </p>
                {item.note && (
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {item.note}
                  </p>
                )}
              </div>
            </div>

            <Link
              href={item.actionHref}
              className="shrink-0 rounded-xs text-xs font-semibold text-primary underline-offset-4 hover:underline"
            >
              {item.actionLabel}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
