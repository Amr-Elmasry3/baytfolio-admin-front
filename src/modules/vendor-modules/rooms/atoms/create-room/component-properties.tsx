import { BtnV2 } from "@/shared/components/common";
import { Input } from "@/shared/components/ui";
import { Plus, Trash2 } from "lucide-react";

export interface PropertyRow {
  name: string;
  value: string;
  unit: string;
}

interface ComponentPropertiesProps {
  rows: PropertyRow[];
  onChange: (rows: PropertyRow[]) => void;
}

export const ComponentProperties = ({
  rows,
  onChange,
}: ComponentPropertiesProps) => {
  const update = (index: number, patch: Partial<PropertyRow>) =>
    onChange(rows.map((row, i) => (i === index ? { ...row, ...patch } : row)));
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-sm font-bold text-text-primary">خصائص القطعة</h3>
          <p className="mt-0.5 text-[11px] text-text-secondary">
            أضف أي تفاصيل إضافية (المقاس، الخامة، الطراز، إلخ)
          </p>
        </div>
        <BtnV2
          type="button"
          variant="white"
          size="sm"
          onClick={() => onChange([...rows, { name: "", value: "", unit: "" }])}
        >
          <Plus className="size-4" />
          إضافة خاصية
        </BtnV2>
      </div>
      {rows.map((row, index) => (
        <div
          key={index}
          className="grid grid-cols-[1fr_1.4fr_0.7fr_auto] items-center gap-2"
        >
          <Input
            value={row.name}
            onChange={(e) => update(index, { name: e.target.value })}
            aria-label="اسم الخاصية"
            placeholder="الخاصية"
          />
          <Input
            value={row.value}
            onChange={(e) => update(index, { value: e.target.value })}
            aria-label="قيمة الخاصية"
            placeholder="القيمة"
          />
          <Input
            value={row.unit}
            onChange={(e) => update(index, { unit: e.target.value })}
            aria-label="وحدة الخاصية"
            placeholder="الوحدة"
          />
          <BtnV2
            type="button"
            variant="none"
            aria-label="حذف خاصية"
            className="size-9! rounded-lg text-text-secondary hover:bg-background hover:text-destructive"
            onClick={() => onChange(rows.filter((_, i) => i !== index))}
          >
            <Trash2 className="size-4" />
          </BtnV2>
        </div>
      ))}
    </div>
  );
};
