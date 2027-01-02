import { ReviewCardHeader } from "./review-card-header";

import { Info, ShieldCheck } from "lucide-react";

import type { CreateRoomValues } from "../../../types/rooms.types";

interface ReviewBasicCardProps {
  onEdit: () => void;
  values: CreateRoomValues;
  categoryLabel: string;
}

export const ReviewBasicCard = ({
  onEdit,
  values,
  categoryLabel,
}: ReviewBasicCardProps) => {
  return (
    <section className="overflow-hidden rounded-xl border border-border-subtle bg-card">
      <ReviewCardHeader
        icon={Info}
        title="المعلومات الأساسية"
        onEdit={onEdit}
      />

      <div className="space-y-4 p-5">
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl bg-background p-4">
            <p className="text-[11px] text-text-secondary">اسم الغرفة الكامل</p>
            <p className="mt-1 font-bold text-text-primary">
              {values.name || "—"}
            </p>
          </div>
          <div className="rounded-xl bg-background p-4">
            <p className="text-[11px] text-text-secondary">
              كود المعرض الداخلي (SKU)
            </p>
            <p className="mt-1 font-bold text-text-primary">
              {values.sku || "—"}
            </p>
          </div>
        </div>

        <div className="rounded-xl bg-background p-4">
          <p className="text-[11px] text-text-secondary">المسار والتصنيف</p>
          <p className="mt-1 text-sm text-text-secondary">
            <span className="font-bold text-primary">{categoryLabel}</span>
          </p>
        </div>

        <div className="rounded-xl bg-background p-4">
          <p className="text-[11px] font-medium text-text-secondary">
            نبذة المعمار والتصميم
          </p>
          <p className="mt-1 text-sm leading-6 text-text-primary">
            {values.about || "—"}
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-xl bg-background p-4 text-sm">
          <ShieldCheck className="size-5 text-primary" />
          <span className="text-text-secondary">مدة الضمان والصيانة:</span>
          <span className="font-bold text-text-primary">
            {values.warranty || "—"}
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-text-secondary">
          <span>الحالة الهيكلية: مستوفية لجميع وسوم البحث</span>
          <span>4 معايير متطابقة</span>
        </div>
      </div>
    </section>
  );
};
