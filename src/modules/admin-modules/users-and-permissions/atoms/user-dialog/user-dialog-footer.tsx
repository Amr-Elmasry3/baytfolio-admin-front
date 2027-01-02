import { BtnV2 } from "@/shared/components/common";
import { DialogFooter, DialogClose } from "@/shared/components/ui";

import { Loader2, Save, UserPlus } from "lucide-react";

import type { UserFormMode } from "../../types/users-and-permissions.types";

interface UserDialogFooterProps {
  mode: UserFormMode;
  formId: string;
  isSubmitting: boolean;
  isDirty: boolean;
}

export const UserDialogFooter = ({
  mode,
  formId,
  isSubmitting,
  isDirty,
}: UserDialogFooterProps) => {
  const isCreate = mode === "create";

  return (
    <DialogFooter className="pt-5 mt-5">
      <DialogClose asChild>
        <BtnV2 type="button" variant="white">
          إلغاء
        </BtnV2>
      </DialogClose>

      <BtnV2
        type="submit"
        form={formId}
        disabled={isSubmitting || !isDirty}
        className={`gap-1.5 ${!isDirty && !isSubmitting ? "opacity-50" : "opacity-100"}`}
      >
        {isSubmitting ? (
          <Loader2 className="size-4 animate-spin" />
        ) : isCreate ? (
          <UserPlus className="size-4" />
        ) : (
          <Save className="size-4" />
        )}
        {isSubmitting
          ? "جاري حفظ التعديلات..."
          : isCreate
            ? "إنشاء المستخدم"
            : "حفظ التعديلات"}
      </BtnV2>
    </DialogFooter>
  );
};
