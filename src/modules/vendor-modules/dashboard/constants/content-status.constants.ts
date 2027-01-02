import { Armchair, Package, type LucideIcon } from "lucide-react";

import type { ContentStatusGroupKey } from "../types/dashboard.types";

export const contentStatusIcons: Record<ContentStatusGroupKey, LucideIcon> = {
  rooms: Armchair,
  packages: Package,
};

export const contentStatusColors = {
  published: "var(--color-success)",
  unpublished: "var(--color-border-divider)",
};
