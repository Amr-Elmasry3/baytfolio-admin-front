import { Fragment } from "react";

import { PagesHeading, SharedPagination } from "@/shared/components/common";
import { ReviewDialog } from "../components/reviews/review-dialog";
import { ReviewsFilters } from "../components/reviews/reviews-filters";
import { ReviewsTable } from "../components/reviews/reviews-table";

import { ChevronLeft } from "lucide-react";

import { reviewsBreadcrumb } from "../constants/reviews.constants";
import { useReviews } from "../hooks/use-reviews";

export const ReviewsPage = () => {
  const { params, selectedReview, onOpenReview, onCloseReview, onPageChange } =
    useReviews();

  return (
    <div>
      <nav
        aria-label="مسار التنقل"
        className="flex items-center gap-1 pb-3 text-xs text-text-secondary"
      >
        {reviewsBreadcrumb.map((item, index) => (
          <Fragment key={item}>
            {index > 0 && <ChevronLeft className="size-3.5" />}
            <span
              className={
                index === reviewsBreadcrumb.length - 1
                  ? "font-bold text-text-primary"
                  : undefined
              }
            >
              {item}
            </span>
          </Fragment>
        ))}
      </nav>

      <PagesHeading
        title="التقييمات"
        description="اطلع على تقييمات معرضك والغرف، وتابع ردود المعرض عليها."
      />

      <div className="space-y-4">
        <ReviewsFilters />
        <ReviewsTable onOpenReview={onOpenReview} />
      </div>

      <SharedPagination
        paginationLabel="تقييمات"
        currentPage={params.page}
        totalItems={5}
        pageSize={5}
        onPageChange={onPageChange}
        className="pt-4"
      />

      <ReviewDialog
        key={selectedReview?.id ?? "closed"}
        review={selectedReview}
        onClose={onCloseReview}
      />
    </div>
  );
};
