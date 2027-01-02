import { Badge } from "@/shared/components/ui";
import { ReviewCardHeader } from "./review-card-header";

import { ImagePlus } from "lucide-react";

import { ImageIcon } from "lucide-react";
import type { RoomComponentItem, RoomImage } from "../../../types/rooms.types";

interface ReviewImagesCardProps {
  onEdit: () => void;
  images: RoomImage[];
  components: RoomComponentItem[];
}

export const ReviewImagesCard = ({
  onEdit,
  images,
  components,
}: ReviewImagesCardProps) => {
  const cover = images.find((i) => i.isCover) ?? images[0];
  return (
    <section className="overflow-hidden rounded-xl border border-border-subtle bg-card">
      <ReviewCardHeader
        icon={ImagePlus}
        title="الصور والمكونات"
        onEdit={onEdit}
      />

      <div className="space-y-4 p-5">
        <div className="relative overflow-hidden rounded-xl">
          {cover ? (
            <img
              src={cover.image}
              alt="الغلاف الرئيسي للغرفة"
              className="aspect-16/10 w-full object-cover"
            />
          ) : (
            <span className="flex aspect-16/10 w-full items-center justify-center border border-border text-text-secondary">
              <ImageIcon className="size-8" />
            </span>
          )}
          <Badge className="absolute bottom-3 inset-s-3 bg-brand-navy text-primary-foreground">
            الغلاف الرئيسي
          </Badge>
        </div>

        <div>
          <h3 className="font-bold text-text-primary">
            {images.length} صور مرفوعة
          </h3>
          <p className="mt-1 text-xs leading-5 text-text-secondary">
            {images.length === 0 ? "لا يوجد حاليًا" : "الصور المرفوعة للغرفة."}
          </p>
        </div>

        <div className="rounded-xl bg-background p-4">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-sm font-bold text-text-primary">
              مكونات الغرفة المجمعة
            </h3>
            <span className="text-[11px] font-medium text-primary">
              {components.length} قطع أساسية
            </span>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {components.map((component) => (
              <Badge
                key={component.id}
                className="bg-white px-2.5 py-1 text-[11px] font-medium text-text-secondary"
              >
                {component.quantity} × {component.name}
              </Badge>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-text-secondary">
          <span>الغلاف الرئيسي: {cover ? cover.caption : "—"}</span>
          <span>{images.length} صورة</span>
        </div>
      </div>
    </section>
  );
};
