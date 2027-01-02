import { useState } from "react";
import { BtnV2, Textarea } from "@/shared/components/common";
import { DialogClose, DialogFooter } from "@/shared/components/ui";
import { CheckCircle2, EyeOff, XCircle } from "lucide-react";

interface Props {
  statusValue: number;
  onPublish: () => void;
  onHide: () => void;
  onReject: (reason: string) => void;
  isPending: boolean;
}

export const ReviewsDialogFooter = ({
  statusValue,
  onPublish,
  onHide,
  onReject,
  isPending,
}: Props) => {
  const [rejecting, setRejecting] = useState(false);
  const [reason, setReason] = useState("");
  return (
    <DialogFooter className="flex-col items-stretch gap-3 border-t border-border bg-white px-6 py-4">
      {rejecting && (
        <Textarea
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="اكتب سبب رفض التقييم..."
        />
      )}
      <div className="flex flex-row flex-wrap items-center justify-between gap-3">
        <DialogClose asChild>
          <BtnV2 size={"lg"} variant={"white"} className="max-[490px]:w-full">
            إغلاق
          </BtnV2>
        </DialogClose>
        <div className="flex flex-wrap items-center gap-2">
          {statusValue !== 2 && (
            <BtnV2
              variant={"destructive"}
              className="max-[490px]:w-full"
              disabled={isPending || (rejecting && !reason.trim())}
              onClick={() =>
                rejecting ? onReject(reason.trim()) : setRejecting(true)
              }
            >
              <XCircle className="size-4" />
              {rejecting ? "تأكيد الرفض" : "رفض التقييم"}
            </BtnV2>
          )}
          {statusValue !== 3 && (
            <BtnV2
              variant={"background"}
              className="max-[490px]:w-full"
              disabled={isPending}
              onClick={onHide}
            >
              <EyeOff className="size-4" />
              إخفاء التقييم
            </BtnV2>
          )}
          {statusValue !== 1 && (
            <BtnV2
              variant={"default"}
              className="max-[490px]:w-full"
              disabled={isPending}
              onClick={onPublish}
            >
              <CheckCircle2 className="size-4" />
              نشر التقييم واعتماده
            </BtnV2>
          )}
        </div>
      </div>
    </DialogFooter>
  );
};
