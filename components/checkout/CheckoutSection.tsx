import type { ReactNode, Ref } from "react";

// One part of the marketplace's checkout and order page (17.47, 17.65): a title,
// something beside it such as "Change", then the content. A thin line parts it
// from the one before; there is no box.
//
// Used inside the checkout's Client Components.

type CheckoutSectionProps = {
  id: string;
  title: string;
  /** On the right of the title. */
  action?: ReactNode;
  /** Lets the page move the keyboard to the title. */
  titleRef?: Ref<HTMLHeadingElement>;
  children: ReactNode;
};

/** What the order costs, on the cart page, the checkout and the order page: a
    flat light panel, the only one on the page. */
export const summaryPanelStyles = "rounded-md bg-[#f7f7f5]";

// ── Styles ───────────────────────────────────────────────────

const sectionStyles = "border-t border-border pt-5 first:border-t-0 first:pt-0";
const titleRowStyles = "flex min-h-11 items-center justify-between gap-4";
const titleStyles = "scroll-mt-4 font-heading text-lg font-semibold focus:outline-none";

export function CheckoutSection({ id, title, action, titleRef, children }: CheckoutSectionProps) {
  return (
    <section aria-labelledby={id} className={sectionStyles}>
      <div className={titleRowStyles}>
        <h2 id={id} ref={titleRef} tabIndex={titleRef === undefined ? undefined : -1} className={titleStyles}>
          {title}
        </h2>
        {action}
      </div>
      <div className="mt-2.5">{children}</div>
    </section>
  );
}
