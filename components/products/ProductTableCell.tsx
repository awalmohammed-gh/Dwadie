import type { ReactNode } from "react";

// 8.8 ProductTableCell: Consistent 14px text, alignment and padding.

type CellAlignment = "left" | "center" | "right";

type ProductTableCellProps = {
  align?: CellAlignment;
  children: ReactNode;
  className?: string;
};

const alignStyles: Record<CellAlignment, string> = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
};

export function ProductTableCell({
  align = "left",
  children,
  className,
}: ProductTableCellProps) {
  return (
    <td
      className={[
        "px-4 py-3 align-middle text-sm text-foreground",
        alignStyles[align],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </td>
  );
}
