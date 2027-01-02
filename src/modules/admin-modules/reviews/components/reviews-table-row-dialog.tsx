import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { BtnV2 } from "@/shared/components/common";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTrigger,
} from "@/shared/components/ui";
import { parseApiError } from "@/shared/api/api-error";
import { DialogHeaderContent } from "../atoms/reviews-dialog/dialog-header-content";
import { ReviewsDialogCommentCard } from "../atoms/reviews-dialog/reviews-dialog-comment-card";
import { ReviewsDialogFooter } from "../atoms/reviews-dialog/reviews-dialog-footer";
import { ReviewsDialogReviewerCard } from "../atoms/reviews-dialog/reviews-dialog-reviewer-card";
import { ReviewsDialogRuleNote } from "../atoms/reviews-dialog/reviews-dialog-rule-note";
import { ReviewsDialogTargetCard } from "../atoms/reviews-dialog/reviews-dialog-target-card";
import { ReviewStatusBadge } from "../atoms/reviews-dialog/review-status-badge";
import { ArrowLeft } from "lucide-react";
import { fetchReviewDetails, updateReviewStatus } from "../api/reviews.api";
import { getReviewDialogMeta } from "../utils/reviews-dialog.utils";
import { statusStyles } from "../constants/reviews.constants";
import type { Review } from "../types/reviews.types";

const isApiConfigured =
  Boolean(import.meta.env.VITE_API_URL) && import.meta.env.MODE !== "test";

export const ReviewsTableRowDialog = ({ review }: { review: Review }) => {
  const [open, setOpen] = useState(false);
  const queryClient = useQueryClient();
  const detailsQuery = useQuery({
    queryKey: ["admin-review", review.id],
    queryFn: () => fetchReviewDetails(review.id),
    enabled: open && isApiConfigured,
  });
  const details = detailsQuery.data;
  const status = details?.status ?? review.status;
  const meta = getReviewDialogMeta(review, details);
  const mutation = useMutation({
    mutationFn: (input: { status: number; reason?: string }) =>
      updateReviewStatus(review.id, input.status, input.reason),
    onSuccess: () => {
      toast.success("تم تحديث حالة التقييم بنجاح");
      queryClient.invalidateQueries({ queryKey: ["admin-reviews"] });
      queryClient.invalidateQueries({ queryKey: ["admin-review", review.id] });
    },
    onError: (error) => toast.error(parseApiError(error).message),
  });
  const act = (statusValue: number, reason?: string) => {
    if (!isApiConfigured) {
      toast.info("تحديث حالة التقييم غير متاح حاليًا");
      return;
    }
    mutation.mutate({ status: statusValue, reason });
  };
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <BtnV2
          variant="background"
          size="lg"
          aria-label={`فتح تقييم ${review.user.name}`}
        >
          فتح التقييم
          <ArrowLeft className="size-3" />
        </BtnV2>
      </DialogTrigger>
      <DialogContent className="max-h-[90dvh] gap-0 overflow-y-auto border-border p-0 sm:max-w-[85%] md:max-w-200">
        <DialogHeader className="flex-row items-start justify-between gap-4 border-b border-border/60 p-6 pb-5 text-start">
          <DialogHeaderContent
            reviewsStatusBadge={
              <ReviewStatusBadge
                statusStyle={statusStyles[status]}
                reviewStatus={status}
              />
            }
          />
        </DialogHeader>
        <div className="flex flex-wrap items-center justify-between gap-2 px-6 py-3 text-xs text-text-secondary">
          <div className="flex flex-wrap items-center gap-3">
            <ReviewStatusBadge
              statusStyle={statusStyles[status]}
              reviewStatus={status}
            />
            <span>{meta.formattedDate}</span>
          </div>
          <span className="font-medium text-text-secondary">
            ID: {meta.reviewCode}
          </span>
        </div>
        <div className="space-y-4 px-6 pb-6">
          <ReviewsDialogReviewerCard review={review} meta={meta} />
          <ReviewsDialogTargetCard meta={meta} />
          <ReviewsDialogCommentCard comment={meta.comment} />
          <ReviewsDialogRuleNote status={status} noteText={meta.noteText} />
        </div>
        <ReviewsDialogFooter
          statusValue={details?.statusValue ?? review.statusValue}
          onPublish={() => act(1)}
          onHide={() => act(3)}
          onReject={(reason) => act(2, reason)}
          isPending={mutation.isPending}
        />
      </DialogContent>
    </Dialog>
  );
};
