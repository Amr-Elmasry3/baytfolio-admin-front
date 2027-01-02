import { useState } from "react";
import { CheckCircle2, XCircle } from "lucide-react";

import { BtnV2, Textarea } from "@/shared/components/common";
import { DialogClose } from "@/shared/components/ui";

interface Props {
  statusValue?: number;
  onApprove: () => void;
  onReject: (reason: string) => void;
  isPending: boolean;
}

export const PromotionsRequestFooter = ({
  statusValue,
  onApprove,
  onReject,
  isPending,
}: Props) => {
  const [rejecting, setRejecting] = useState(false);
  const [reason, setReason] = useState("");
  return (
    <div className="bg-white border-t border-border px-6 py-4">
      {rejecting && (
        <Textarea
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="اكتب سبب رفض الطلب..."
          className="mb-3"
        />
      )}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <DialogClose asChild>
          <BtnV2 variant={"white"} className="max-[490px]:w-full">
            إغلاق
          </BtnV2>
        </DialogClose>

        <div className="flex flex-wrap items-center gap-2">
          {statusValue !== 4 && (
            <BtnV2
              variant={"destructive"}
              className="max-[490px]:w-full"
              disabled={isPending || (rejecting && !reason.trim())}
              onClick={() =>
                rejecting ? onReject(reason.trim()) : setRejecting(true)
              }
            >
              <XCircle className="size-4" />
              {rejecting ? "تأكيد الرفض" : "رفض الطلب"}
            </BtnV2>
          )}

          {statusValue !== 2 && (
            <BtnV2
              className="max-[490px]:w-full"
              disabled={isPending}
              onClick={onApprove}
            >
              <CheckCircle2 className="size-4" />
              اعتماد وبدء الترويج فوراً
            </BtnV2>
          )}
        </div>
      </div>
    </div>
  );
};
