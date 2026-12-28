"use client";

import { useId, type ReactNode } from "react";
import Image from "next/image";
import { CalendarDays } from "lucide-react";
import { useVendorDashboard } from "@/components/dashboard/VendorDashboardProvider";
import { WeekdayBars } from "@/components/dashboard/WeekdayBars";
import { bestSellingProduct, busiestDay, clicksByWeekday } from "@/lib/shop-figures";

// "Your best day and product" on the overview (18.8): the day of the week and
// the product that bring the most WhatsApp clicks, beside a bar for each day.
//
// Clicks, not sales: Dwadie sees a customer open WhatsApp with their order,
// but the sale itself is agreed there. The card says so.
//
// It always covers the last 30 days, like the figure cards and the product
// list.
//
// Client Component: the open shop's figures reach it through React context.

// ── Styles ───────────────────────────────────────────────────

const cardStyles = "@container rounded-xl border border-border bg-surface p-5";
const titleStyles = "font-heading text-base font-bold text-foreground";
const descriptionStyles = "mt-0.5 text-[13px] leading-5 text-muted-foreground";

// The two answers, then the bars; side by side when the card has room.
const columnsStyles = "mt-5 grid gap-6 @xl:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] @xl:gap-8";
const answersStyles = "flex flex-col gap-5 self-center";

const pictureStyles =
  "relative grid size-12 shrink-0 place-items-center overflow-hidden rounded-lg " +
  "bg-primary-soft text-primary";

export function BestDayAndProductCard() {
  const headingId = useId();
  const { figures } = useVendorDashboard();
  const days = clicksByWeekday(figures.days);
  const day = busiestDay(days);
  const product = bestSellingProduct(figures.topProducts);

  return (
    <section aria-labelledby={headingId} className={cardStyles}>
      <h2 id={headingId} className={titleStyles}>
        Your best day and product
      </h2>
      <p className={descriptionStyles}>
        From WhatsApp clicks in the last 30 days. The sale itself is agreed in WhatsApp.
      </p>

      <div className={columnsStyles}>
        <dl className={answersStyles}>
          <Answer
            question="Busiest day"
            answer={day.name}
            detail={`About ${clicksText(Math.round(day.average))} every ${day.name}`}
            picture={<CalendarDays aria-hidden="true" className="size-5.5" />}
          />
          {product !== undefined && (
            <Answer
              question="Best product"
              answer={product.name}
              detail={`${clicksText(product.figures["30d"].clicks)}, most on ${product.bestDay}s`}
              picture={
                product.imageSrc !== undefined && (
                  <Image src={product.imageSrc} alt="" fill sizes="48px" className="object-cover" />
                )
              }
            />
          )}
        </dl>

        <WeekdayBars days={days} busiest={day} />
      </div>
    </section>
  );
}

function clicksText(count: number): string {
  return count === 1 ? "1 click" : `${count} clicks`;
}

type AnswerProps = {
  question: string;
  answer: string;
  detail: string;
  picture: ReactNode;
};

function Answer({ question, answer, detail, picture }: AnswerProps) {
  return (
    <div className="flex items-center gap-3.5">
      <span className={pictureStyles}>{picture}</span>
      <div className="min-w-0">
        <dt className="text-xs text-muted-foreground">{question}</dt>
        <dd>
          <span className="block font-heading text-lg leading-6 font-bold text-foreground">
            {answer}
          </span>
          <span className="block text-[13px] leading-5 text-muted-foreground">{detail}</span>
        </dd>
      </div>
    </div>
  );
}
