import type { ReceiptDetail } from "@/lib/order-receipt";

// What the shopper filled in, on the page after checkout (18.4): who ordered,
// where it goes, and any gift, questions or note. Each template passes its own
// class lists.

type ReceiptDetailsProps = {
  details: ReceiptDetail[];
  className?: string;
  rowClassName?: string;
  nameClassName: string;
  linesClassName?: string;
};

export function ReceiptDetails({
  details,
  className,
  rowClassName,
  nameClassName,
  linesClassName = "",
}: ReceiptDetailsProps) {
  return (
    <dl className={className}>
      {details.map(({ name, lines }) => (
        <div key={name} className={rowClassName}>
          <dt className={nameClassName}>{name}</dt>
          <dd className={`min-w-0 wrap-anywhere ${linesClassName}`}>
            {lines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  );
}
