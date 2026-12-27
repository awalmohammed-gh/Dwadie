import type { ReactNode, Ref } from "react";

// One white card of the marketplace's checkout (17.47): a title, something
// beside it such as "Change", a thin line, then the content.
//
// Used inside the checkout's Client Component.

type CheckoutCardProps = {
  id: string;
  title: string;
  /** On the right of the title. */
  action?: ReactNode;
  /** Lets the page move the keyboard to the title. */
  titleRef?: Ref<HTMLHeadingElement>;
  className?: string;
  children: ReactNode;
};

// ── Styles ───────────────────────────────────────────────────

const cardStyles = "rounded-lg bg-surface shadow-sm";
const titleRowStyles =
  "flex min-h-13 items-center justify-between gap-4 border-b border-border px-4 sm:px-6";
const titleStyles =
  "scroll-mt-4 py-2 font-heading text-[1.0625rem] font-extrabold tracking-tight focus:outline-none lg:text-lg";

export function CheckoutCard({
  id,
  title,
  action,
  titleRef,
  className = "",
  children,
}: CheckoutCardProps) {
  return (
    <section aria-labelledby={id} className={`${cardStyles} ${className}`}>
      <div className={titleRowStyles}>
        <h2 id={id} ref={titleRef} tabIndex={titleRef === undefined ? undefined : -1} className={titleStyles}>
          {title}
        </h2>
        {action}
      </div>
      <div className="px-4 py-5 sm:px-6">{children}</div>
    </section>
  );
}
