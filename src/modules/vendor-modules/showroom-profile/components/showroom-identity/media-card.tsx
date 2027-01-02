import { BtnV2 } from "@/shared/components/common";
import { toast } from "@/shared/lib/toast";
import { SectionCard } from "../../atoms/section-card";

import { Image, ImagePlus, Upload } from "lucide-react";

interface MediaCardProps {
  logo: string | null;
  coverImage: string | null;
  showroomName: string;
}

export const MediaCard = ({
  logo,
  coverImage,
  showroomName,
}: MediaCardProps) => {
  const unavailable = () => toast.error("تغيير الصورة غير متاح حاليًا");
  return (
    <SectionCard
      icon={Image}
      title="هوية المعرض"
      description="العناصر البصرية الأساسية التي تعكس هوية المعرض وتميزه أمام العملاء."
    >
      <div>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold text-text-primary">صورة الغلاف</h3>

            <p className="mt-1 text-xs text-text-secondary">
              تظهر في أعلى واجهة المعرض والنتائج المميزة في منصة BaytFolio.
            </p>
          </div>

          <BtnV2 variant="white" size="sm" type="button" onClick={unavailable}>
            <Upload className="size-4" />
            تغيير صورة الغلاف
          </BtnV2>
        </div>

        <div className="mt-3 flex min-h-52 items-center justify-center overflow-hidden rounded-xl border border-border-divider bg-background">
          {coverImage ? (
            <img
              src={coverImage}
              alt="صورة الغلاف الحالية"
              className="h-52 w-full object-cover"
            />
          ) : (
            <div className="flex flex-col items-center gap-2 text-text-secondary">
              <ImagePlus className="size-8" />
              <span className="text-xs">لا يوجد حاليًا</span>
            </div>
          )}
        </div>

        <div className="mt-3 flex justify-end">
          <BtnV2
            variant="white"
            size="sm"
            type="button"
            onClick={() =>
              coverImage
                ? window.open(coverImage, "_blank", "noopener")
                : toast.error("معاينة الغلاف غير متاحة حاليًا")
            }
          >
            معاينة الغلاف الحالي
          </BtnV2>
        </div>
      </div>

      <div className="border-t border-border-divider pt-6">
        <h3 className="text-sm font-bold text-text-primary">شعار المعرض</h3>

        <p className="mt-1 text-xs text-text-secondary">
          الشعار المعتمد للمعرض، يظهر بجانب اسمك وقوائم المنتجات وفي بطاقات
          البحث.
        </p>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border-divider bg-background p-4">
          <div className="flex items-center gap-3">
            {logo ? (
              <img
                src={logo}
                alt="شعار المعرض"
                className="size-14 min-w-14 rounded-xl object-cover"
              />
            ) : (
              <span className="flex size-14 min-w-14 items-center justify-center rounded-xl bg-brand-navy text-brand-gold">
                <ImagePlus className="size-6" />
              </span>
            )}

            <div>
              <p className="text-sm font-bold text-text-primary">
                شعار {showroomName || "المعرض"}
              </p>

              <p className="mt-0.5 text-xs text-text-secondary">
                صيغة مربعة متناسقة مع كافة بطاقات التجهيز والغرف.
              </p>
            </div>
          </div>

          <BtnV2 variant="white" size="sm" type="button" onClick={unavailable}>
            <Upload className="size-4" />
            تغيير الشعار
          </BtnV2>
        </div>
      </div>
    </SectionCard>
  );
};
