import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/components/ui";

import { contentStatusGroups } from "../data/content-status.data";
import { StatusDonut } from "./atoms/status-donut";

export const ContentStatusCard = () => {
  return (
    <Card className="gap-0 rounded-xl border-border-subtle shadow-none">
      <CardHeader className="flex flex-row items-start justify-between gap-3 px-5 pt-5">
        <div>
          <CardTitle className="text-base font-bold text-text-primary">
            حالة المحتوى
          </CardTitle>

          <CardDescription className="mt-1 text-xs text-text-muted">
            حالة التوفر والنشر الحالية للمعرض
          </CardDescription>
        </div>

        <Badge
          variant="outline"
          className="shrink-0 rounded-full px-2.5 py-1 text-[11px] font-medium text-text-secondary"
        >
          توزيع دورة النشر
        </Badge>
      </CardHeader>

      <CardContent className="grid gap-4 px-5 pb-5 pt-4 sm:grid-cols-2">
        {contentStatusGroups.map((group) => (
          <StatusDonut key={group.key} group={group} />
        ))}
      </CardContent>
    </Card>
  );
};
