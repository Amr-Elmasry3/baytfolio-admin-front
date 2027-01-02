import { Badge } from "@/shared/components/ui";
import { RoomPreviewHeader } from "../room-preview-header";
import { CompletionCard } from "../completion-card";
import { AvailabilityField } from "../../../atoms/create-room/availability-field";
import { DiscountTypeField } from "../../../atoms/create-room/discount-type-field";
import { SectionCard } from "../../../atoms/create-room/section-card";
import { TextField } from "../../../atoms/create-room/text-field";
import { Banknote, Tag } from "lucide-react";
import type { UseFormReturn } from "react-hook-form";
import { priceCompletionItems } from "../../../constants/rooms.constants";
import type { CreateRoomValues } from "../../../types/rooms.types";
interface PriceRoomStepProps {
  form: UseFormReturn<CreateRoomValues>;
  image?: string;
  categoryLabel?: string;
}
export const PriceRoomStep = ({
  form,
  image,
  categoryLabel,
}: PriceRoomStepProps) => {
  const values = form.watch();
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
  const done = [
    values.price,
    values.availability,
    values.preparationDays,
  ].filter(Boolean).length;
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <SectionCard
          icon={Banknote}
          title="السعر والتوفر"
          description="حدد سعر الغرفة وحالة توفرها ومدة التجهيز."
        >
          <TextField
            control={form.control}
            name="price"
            label="السعر الحالي"
            required
            numeric
            note="السعر المعروض للعميل شامل الضريبة"
            endAddon={<span className="text-xs text-text-secondary">ج.م</span>}
            helper="هذا هو السعر الأساسي الذي سيدفعه المشتري عبر منصة بيت فوليو شامل الضريبة."
          />
          <DiscountTypeField control={form.control} />
          {values.discountType !== "none" && (
            <TextField
              control={form.control}
              name="discountValue"
              label="قيمة الخصم"
              required
              numeric
              endAddon={
                <span className="text-xs text-text-secondary">ج.م</span>
              }
            />
          )}
          <p className="flex flex-wrap items-center gap-2 rounded-xl bg-background px-4 py-3 text-sm text-text-secondary">
            <Tag className="size-4 text-brand-gold" />
            السعر قبل الخصم:
            <span className="font-bold text-text-primary">
              {fmt(before)} ج.م
            </span>
            • التوفير:
            <span className="font-bold text-text-primary">
              {fmt(saving)} ج.م ({percent}%)
            </span>
          </p>
          <AvailabilityField control={form.control} />
          <TextField
            control={form.control}
            name="preparationDays"
            label="مدة التجهيز"
            required
            numeric
            endAddon={<span className="text-xs text-text-secondary">يوم</span>}
            helper="المدة المتوقعة لتجهيز الغرفة وتسليمها للعميل بالأيام (مثال: 14 يوماً)."
          />
        </SectionCard>
      </div>
      <div className="space-y-4">
        <section className="rounded-xl border border-border-subtle bg-card p-5">
          <RoomPreviewHeader
            title="معاينة السعر"
            image={image}
            categoryLabel={categoryLabel}
            code={values.sku}
            name={values.name}
          />
          <div className="mt-4 rounded-xl bg-background p-4">
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs text-text-secondary">
                السعر النهائي:
              </span>
              <span className="text-xl font-bold text-text-primary">
                {fmt(values.price)}{" "}
                <span className="text-xs font-medium">ج.م</span>
              </span>
            </div>
            <div className="mt-2 flex items-center justify-between gap-3">
              <span className="text-xs text-text-secondary line-through">
                {fmt(before)} ج.م
              </span>
              <Badge className="bg-success/10 text-success">
                وفر {percent}%
              </Badge>
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between text-xs">
            <span className="flex items-center gap-1.5 font-medium text-success">
              <span className="size-2 rounded-full bg-success" />
              {values.availability === "available"
                ? "متاحة للطلب"
                : "غير متاحة"}
            </span>
            <span className="text-text-secondary">
              مدة التجهيز: {values.preparationDays} يوم
            </span>
          </div>
        </section>
        <CompletionCard
          summary={`${done} من 3 بيانات أساسية مكتملة`}
          items={priceCompletionItems}
        />
      </div>
    </div>
  );
};
