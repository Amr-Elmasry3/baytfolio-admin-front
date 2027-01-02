import { BtnV2 } from "@/shared/components/common";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/components/ui";
import { UsageRing } from "../atoms/usage-ring";

import { RotateCw } from "lucide-react";

import type { UsageLimit } from "../types/dashboard.types";

export const UsageLimitsCard = ({
  limits,
  onRefresh,
  refreshing,
}: {
  limits: UsageLimit[];
  onRefresh: () => void;
  refreshing: boolean;
}) => {
  return (
    <Card className="gap-0 rounded-xl border-border-subtle shadow-none">
      <CardHeader className="flex flex-row items-start justify-between gap-3">
        <div>
          <CardTitle className="text-base font-bold text-text-primary">
            حدود الاستخدام
          </CardTitle>

          <CardDescription className="mt-1 text-xs text-text-secondary">
            معدل استهلاك موارد المعرض بالعقد
          </CardDescription>
        </div>

        <BtnV2
          size={"icon-sm"}
          variant={"white"}
          onClick={onRefresh}
          disabled={refreshing}
          aria-label="تحديث حدود الاستخدام"
        >
          <RotateCw className="size-4 shrink-0 text-text-secondary" />
        </BtnV2>
      </CardHeader>

      <CardContent className="flex flex-wrap items-start justify-around gap-4 px-5 pb-5 pt-4">
        {limits.map((limit) => (
          <UsageRing key={limit.key} limit={limit} />
        ))}
      </CardContent>
    </Card>
  );
};
