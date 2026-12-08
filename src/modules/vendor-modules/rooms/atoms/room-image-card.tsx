import { Badge } from "@/shared/components/ui";

import { GripVertical, RefreshCw, Star, Trash2 } from "lucide-react";

import type { RoomImage } from "../types/rooms.types";

interface RoomImageCardProps {
  roomImage: RoomImage;
}

export const RoomImageCard = ({ roomImage }: RoomImageCardProps) => {
  return (
    <article
      className={`relative overflow-hidden rounded-xl ${
        roomImage.isCover ? "sm:col-span-2" : ""
      }`}
    >
      <img
        src={roomImage.image}
        alt={roomImage.caption}
        className="aspect-[4/3] w-full object-cover"
      />

      <span className="absolute start-3 top-3 flex size-8 items-center justify-center rounded-lg bg-white/85 text-text-secondary">
        <GripVertical className="size-4" />
      </span>

      {roomImage.isCover && (
        <Badge className="absolute end-3 top-3 gap-1 bg-brand-navy text-primary-foreground">
          <Star className="size-3.5" />
          الصورة الرئيسية للغلاف
        </Badge>
      )}

      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-4 pt-10 text-white">
        <p className="text-sm font-bold">{roomImage.caption}</p>
        {roomImage.meta && (
          <p className="mt-0.5 text-[11px] text-white/80">{roomImage.meta}</p>
        )}

        <div className="mt-3 flex items-center gap-2">
          <button
            type="button"
            aria-label={`حذف ${roomImage.caption}`}
            className="flex size-8 items-center justify-center rounded-lg bg-destructive text-white"
          >
            <Trash2 className="size-4" />
          </button>
          <button
            type="button"
            className="flex items-center gap-1.5 rounded-lg bg-white/20 px-3 py-1.5 text-xs font-medium backdrop-blur"
          >
            {roomImage.isCover ? (
              <>
                <RefreshCw className="size-3.5" />
                استبدال
              </>
            ) : (
              <>
                <Star className="size-3.5" />
                تعيين كرئيسية
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
};
