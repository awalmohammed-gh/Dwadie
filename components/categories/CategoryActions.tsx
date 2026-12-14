"use client";

import { Ellipsis, Pencil, Trash2 } from "lucide-react";
import { Dropdown } from "@/components/ui/Dropdown";

// 9.9 CategoryActions: Edit and delete dropdown actions.

type CategoryActionsProps = {
  categoryName: string;
  onEdit: () => void;
  onDelete: () => void;
};

export function CategoryActions({
  categoryName,
  onEdit,
  onDelete,
}: CategoryActionsProps) {
  return (
    <Dropdown
      label={`Actions for ${categoryName}`}
      icon={<Ellipsis />}
      align="end"
      items={[
        {
          kind: "action",
          label: "Edit category",
          icon: <Pencil />,
          onSelect: onEdit,
        },
        { kind: "separator" },
        {
          kind: "action",
          label: "Delete category",
          icon: <Trash2 />,
          destructive: true,
          onSelect: onDelete,
        },
      ]}
    />
  );
}
