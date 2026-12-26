import type { ReactElement } from "react";
import { Eye, MessageCircle, Package, Pencil, Plus, Tag } from "lucide-react";
import type { ActivityKind } from "@/lib/dashboard";

// One icon per kind of activity (RA1), for "Recent activity" and the
// notifications.
export const activityIcons: Record<ActivityKind, ReactElement> = {
  edit: <Pencil />,
  add: <Plus />,
  category: <Tag />,
  views: <Eye />,
  whatsapp: <MessageCircle />,
  product: <Package />,
};
