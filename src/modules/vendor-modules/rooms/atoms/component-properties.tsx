import { BtnV2 } from "@/shared/components/common";

import { Plus } from "lucide-react";

import { componentPropertyRows } from "../data/room-media.data";
import { ComponentPropertyRow } from "./component-property-row";

export const ComponentProperties = () => {
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-sm font-bold text-text-primary">خصائص القطعة</h3>
          <p className="mt-0.5 text-[11px] text-text-secondary">
            أضف أي تفاصيل إضافية (المقاس، الخامة، الطراز، إلخ)
          </p>
        </div>
        <BtnV2 type="button" variant="white" size="sm">
          <Plus className="size-4" />
          إضافة خاصية
        </BtnV2>
      </div>

      {componentPropertyRows.map((row) => (
        <ComponentPropertyRow
          key={row.id}
          label={row.label}
          value={row.value}
          unit={row.unit}
        />
      ))}
    </div>
  );
};
