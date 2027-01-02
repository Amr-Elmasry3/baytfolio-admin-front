import { Check, Loader2 } from "lucide-react";

import { BtnV2 } from "@/shared/components/common";

import { showroomIdentityFormId } from "../constants/showroom-profile.constants";

interface ShowroomSaveBarProps {
  onCancel: () => void;
  isDirty: boolean;
  isSaving: boolean;
}

export const ShowroomSaveBar = ({
  onCancel,
  isDirty,
  isSaving,
}: ShowroomSaveBarProps) => {
  return (
    <div className="sticky bottom-0 z-40 mt-1 flex flex-wrap justify-end gap-4 rounded-xl border border-border bg-white px-5 py-4 shadow-sm">
      <BtnV2
        type="button"
        variant="white"
        onClick={onCancel}
        disabled={!isDirty || isSaving}
        className={!isDirty ? "opacity-50" : undefined}
      >
        إلغاء التغييرات
      </BtnV2>

      <BtnV2
        type="submit"
        form={showroomIdentityFormId}
        disabled={!isDirty || isSaving}
        className={!isDirty ? "opacity-50" : "opacity-100"}
      >
        {isSaving ? (
          <Loader2 className="size-4 animate-spin" />
        ) : (
          <Check className="size-4" />
        )}
        {isSaving ? "جاري حفظ التعديلات..." : "حفظ التغييرات"}
      </BtnV2>
    </div>
  );
};
