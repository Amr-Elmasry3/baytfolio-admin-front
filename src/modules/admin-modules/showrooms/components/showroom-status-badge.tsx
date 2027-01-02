import { Badge } from "@/shared/components/ui";

import type { ShowroomStatus } from "../types/showroom";

interface ShowroomStatusBadgeProps {
  status: ShowroomStatus;
  label?: string;
}

const statusConfig: Record<
  ShowroomStatus,
  { label: string; className: string }
> = {
  active: {
    label: "نشط",
    className: "bg-status-active-bg text-status-active-fg",
  },
  suspended: {
    label: "موقوف",
    className: "bg-status-suspended-bg text-status-suspended-fg",
  },
  draft: {
    label: "مسودة",
    className: "bg-status-pending-bg text-status-pending-fg",
  },
  pending: {
    label: "معلق",
    className: "bg-status-pending-bg text-status-pending-fg",
  },
};

export default function ShowroomStatusBadge({
  status,
  label,
}: ShowroomStatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <Badge
      variant="outline"
      className={`whitespace-nowrap border-transparent px-3 py-1 text-xs font-medium ${config.className}`}
    >
      {label ?? config.label}
    </Badge>
  );
}
