import { RotateCw } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/components/ui";

import { usageLimits } from "../data/usage-limits.data";
import { UsageRing } from "./atoms/usage-ring";

export const UsageLimitsCard = () => {
  return (
    <Card className="gap-0 rounded-xl border-border-subtle shadow-none">
      <CardHeader className="flex flex-row items-start justify-between gap-3 px-5 pt-5">
        <div>
          <CardTitle className="text-base font-bold text-text-primary">
            حدود الاستخدام
          </CardTitle>

          <CardDescription className="mt-1 text-xs text-text-muted">
            معدل استهلاك موارد المعرض بالعقد
          </CardDescription>
        </div>

        <RotateCw className="size-4 shrink-0 text-text-muted" />
      </CardHeader>

      <CardContent className="flex items-start justify-around gap-4 px-5 pb-5 pt-4">
        {usageLimits.map((limit) => (
          <UsageRing key={limit.key} limit={limit} />
        ))}
      </CardContent>
    </Card>
  );
};
