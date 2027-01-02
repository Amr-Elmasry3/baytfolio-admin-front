import { Badge } from "@/shared/components/ui";

import { Banknote, Truck } from "lucide-react";

import { ReviewCardHeader } from "./review-card-header";

import type { CreateRoomValues } from "../../../types/rooms.types";

interface ReviewPriceCardProps {
  onEdit: () => void;
  values: CreateRoomValues;
}

export const ReviewPriceCard = ({ onEdit, values }: ReviewPriceCardProps) => {
  const saving =
    values.discountType === "fixed"
      ? values.discountValue
      : values.discountType === "percentage" && values.discountValue < 100
        ? Math.round(
            (values.price * values.discountValue) /
              (100 - values.discountValue),
          )
        : 0;
  const before = values.price + saving;
  const percent = before ? Math.round((saving / before) * 100) : 0;
  const fmt = (n: number) => n.toLocaleString("en-US");
  return (
    <section className="overflow-hidden rounded-xl border border-border-subtle bg-card">
      <ReviewCardHeader icon={Banknote} title="السعر والتوفر" onEdit={onEdit} />

      <div className="space-y-4 p-5">
        <div className="flex flex-wrap items-end justify-between gap-4 rounded-xl bg-background p-4">
          <div>
            <p className="text-[11px] text-text-secondary">
              السعر الحالي للعميل
            </p>
            <p className="mt-1 text-3xl font-bold text-text-primary">
              {fmt(values.price)}{" "}
              <span className="text-sm font-medium">ج.م</span>
            </p>
          </div>
          <div className="text-start">
            <p className="flex items-center gap-2">
              <span className="text-sm text-text-secondary line-through">
                {fmt(before)} ج.م
              </span>
              <Badge className="bg-brand-navy text-primary-foreground">
                خصم {percent}%
              </Badge>
            </p>
            <p className="mt-1 text-[11px] text-text-secondary">
              وفر {fmt(saving)} ج.م
            </p>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl bg-background p-4">
            <p className="text-[11px] text-text-secondary">حالة توفر المخزون</p>
            <p className="mt-1 flex items-center gap-2 font-bold text-text-primary">
              <span className="size-2 rounded-full bg-primary" />
              {values.availability === "available"
                ? "متاحة وجاهزة للطلب"
                : "غير متاحة"}
            </p>
          </div>
          <div className="rounded-xl bg-background p-4">
            <p className="text-[11px] text-text-secondary">
              مدة التجهيز والتسليم
            </p>
            <p className="mt-1 flex items-center gap-2 font-bold text-text-primary">
              <Truck className="size-4 text-text-secondary" />
              {values.preparationDays} يوم عمل
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-text-secondary">
          <span>شامل ضريبة القيمة المضافة والشحن والتركيب</span>
          <span>تسعير نهائي</span>
        </div>
      </div>
    </section>
  );
};
