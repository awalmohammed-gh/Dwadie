import { CreditCard, MessageCircle, Store } from "lucide-react";

const trustItems = [
  {
    icon: Store,
    title: "Discover local shops",
    description:
      "Find unique products from Ghanaian businesses across the country.",
  },
  {
    icon: MessageCircle,
    title: "Order directly on WhatsApp",
    description:
      "Chat with the vendor, ask questions and place your order easily.",
  },
  {
    icon: CreditCard,
    title: "Arrange payment with the vendor",
    description:
      "Agree on a convenient payment method with the business directly (e.g. mobile money, bank transfer or cash on delivery).",
  },
];

// From 768px the three items sit in columns split by dividers. Each column's
// padding keeps its text 28px from the dividers: the first column only on its
// right, the middle one on both sides, the last one only on its left.
const columnPaddings = ["md:pr-7", "md:px-7", "md:pl-7"];

export function MarketplaceTrustStrip() {
  return (
    <div className="rounded-2xl border border-[#ebe6d8] bg-[#f5f2e9] px-5 py-6 sm:px-8 sm:py-7">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:divide-x md:divide-[#e2ddd0] md:gap-0">
        {trustItems.map((item, idx) => {
          const Icon = item.icon;
          const columnPadding = columnPaddings[idx];

          return (
            <div
              key={item.title}
              className={`flex items-start gap-3.5 ${columnPadding}`}
            >
              <div className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-xl text-primary">
                <Icon aria-hidden="true" className="size-7 stroke-[1.6]" />
              </div>
              <div>
                <h3 className="font-heading text-sm font-bold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
