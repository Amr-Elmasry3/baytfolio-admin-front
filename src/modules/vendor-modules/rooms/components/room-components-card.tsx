import { BtnV2 } from "@/shared/components/common";

import { Boxes, Plus } from "lucide-react";

import { RoomComponentRow } from "../atoms/room-component-row";
import { SectionCard } from "../atoms/section-card";
import { roomComponents } from "../data/room-media.data";
import { AddComponentDialog } from "./add-component-dialog";

export const RoomComponentsCard = () => {
  return (
    <SectionCard
      icon={Boxes}
      title="مكونات الغرفة"
      description="أضف القطع الرئيسية التي تشملها الغرفة وحدد تفاصيل كل قطعة."
      badge="4 مكونات"
    >
      <div className="flex justify-end">
        <AddComponentDialog>
          <BtnV2 type="button">
            <Plus className="size-4" />
            إضافة مكون
          </BtnV2>
        </AddComponentDialog>
      </div>

      <div className="space-y-3">
        {roomComponents.map((component) => (
          <RoomComponentRow key={component.id} component={component} />
        ))}
      </div>
    </SectionCard>
  );
};
