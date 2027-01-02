import { CompletionCard } from "../completion-card";
import { RoomPreviewHeader } from "../room-preview-header";
import { SectionCard } from "../../../atoms/create-room/section-card";
import { SelectField } from "../../../atoms/create-room/select-field";
import { TextField } from "../../../atoms/create-room/text-field";
import { TextareaField } from "../../../atoms/create-room/textarea-field";

import { SlidersHorizontal } from "lucide-react";

import type { UseFormReturn } from "react-hook-form";

import {
  subcategoryOptions,
  warrantyOptions,
} from "../../../constants/rooms.constants";
import { basicCompletionItems } from "../../../constants/rooms.constants";

import type {
  CreateRoomValues,
  SelectOption,
} from "../../../types/rooms.types";

interface BasicRoomStepProps {
  form: UseFormReturn<CreateRoomValues>;
  categories: SelectOption[];
  image?: string;
}

export const BasicRoomStep = ({
  form,
  categories,
  image,
}: BasicRoomStepProps) => {
  const values = form.watch();
  const categoryLabel =
    categories.find((c) => c.value === values.category)?.label ?? "—";
  const done = [
    values.name,
    values.category,
    values.about,
    values.warranty,
  ].filter(Boolean).length;
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <SectionCard
          icon={SlidersHorizontal}
          title="المعلومات الأساسية للغرفة"
          description="أدخل البيانات الأساسية التي تعرّف الغرفة وتحدد تصنيفها داخل BaytFolio."
        >
          <TextField
            control={form.control}
            name="name"
            label="اسم الغرفة"
            required
            helper="يظهر هذا الاسم للعملاء في تفاصيل الغرفة ونتائج البحث."
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <SelectField
              control={form.control}
              name="category"
              label="التصنيف الرئيسي"
              required
              options={categories}
            />
            <SelectField
              control={form.control}
              name="subcategory"
              label="التصنيف الفرعي"
              optional
              options={subcategoryOptions}
            />
          </div>

          <TextField
            control={form.control}
            name="sku"
            label="كود المعرض الداخلي (SKU)"
            optional
            note="نظام الجرد الداخلي"
            startAddon={<span className="text-text-secondary">#</span>}
            helper="كود اختياري خاص بالمعرض لتسهيل إدارة الغرف داخلياً."
          />

          <SelectField
            control={form.control}
            name="warranty"
            label="مدة الضمان المعتمد"
            required
            options={warrantyOptions}
            helper="يغطي عيوب التصنيع والهيكل الخشبي."
          />

          <TextareaField
            control={form.control}
            name="about"
            label="نبذة عن الغرفة وتفاصيلها"
            maxLength={600}
            counterLabel={`${values.about.length} / 600 حرف`}
            helper="اكتب وصفاً مختصراً وواضحاً يشرح فكرة الغرفة وما يميزها."
          />
        </SectionCard>
      </div>

      <div className="space-y-4">
        <section className="rounded-xl border border-border-subtle bg-card p-5">
          <RoomPreviewHeader
            title="معاينة البطاقة"
            image={image}
            categoryLabel={categoryLabel}
            code={values.sku}
            name={values.name}
          />
          <p className="mt-1 text-xs leading-5 text-text-secondary">
            {values.about || "—"}
          </p>
        </section>

        <CompletionCard
          summary={`${done} من 4 بيانات أساسية مكتملة`}
          items={basicCompletionItems}
        />
      </div>
    </div>
  );
};
