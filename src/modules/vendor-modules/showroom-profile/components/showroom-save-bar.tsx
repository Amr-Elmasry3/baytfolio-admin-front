import { Check } from "lucide-react";

import { BtnV2 } from "@/shared/components/common";

import { showroomIdentityFormId } from "../constants/showroom-profile.constants";

interface ShowroomSaveBarProps {
  onCancel: () => void;
}

export const ShowroomSaveBar = ({ onCancel }: ShowroomSaveBarProps) => {
  return (
    <div className="sticky bottom-0 z-10 mt-6 flex items-center justify-end gap-3 border-t border-border-divider bg-card px-5 py-4">
      <BtnV2 type="button" variant="white" onClick={onCancel}>
        إلغاء التغييرات
      </BtnV2>

      <BtnV2 type="submit" form={showroomIdentityFormId}>
        <Check className="size-4" />
        حفظ التغييرات
      </BtnV2>
    </div>
  );
};
