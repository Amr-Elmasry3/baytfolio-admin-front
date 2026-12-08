import { Input } from "@/shared/components/ui";

import { Trash2 } from "lucide-react";

interface ComponentPropertyRowProps {
  label: string;
  value: string;
  unit: string;
}

export const ComponentPropertyRow = ({
  label,
  value,
  unit,
}: ComponentPropertyRowProps) => {
  return (
    <div className="grid grid-cols-[1fr_1.4fr_0.7fr_auto] items-center gap-2">
      <Input defaultValue={label} aria-label="اسم الخاصية" />
      <Input defaultValue={value} aria-label={`قيمة ${label}`} />
      <Input defaultValue={unit} aria-label={`وحدة ${label}`} />
      <button
        type="button"
        aria-label={`حذف خاصية ${label}`}
        className="flex size-9 items-center justify-center rounded-lg text-text-secondary hover:bg-background hover:text-destructive"
      >
        <Trash2 className="size-4" />
      </button>
    </div>
  );
};
