import { Badge } from "@/components/ui/Badge";
import { productStatusLabels } from "@/lib/products";
import type { BadgeVariant, VendorProductStatus } from "@/lib/types";

// 8.10 ProductStatusBadge: Semantic status color and readable label.

type ProductStatusBadgeProps = {
  status: VendorProductStatus;
  className?: string;
};

const statusVariants: Record<VendorProductStatus, BadgeVariant> = {
  published: "success",
  draft: "warning",
  archived: "neutral",
};

export function ProductStatusBadge({
  status,
  className,
}: ProductStatusBadgeProps) {
  return (
    <Badge variant={statusVariants[status]} className={className}>
      {productStatusLabels[status]}
    </Badge>
  );
}
