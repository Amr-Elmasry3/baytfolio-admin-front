import { Info } from "lucide-react";
import {
  SharedPagination,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/components/common";
import { useReviews } from "../hooks/use-reviews";
import { ReviewsTableRow } from "./reviews-table-row";

export const ReviewsContent = () => {
  const { items, total, page, setParams, isLoading, isError } = useReviews();
  return (
    <section>
      <Table className="min-w-250">
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead className="ps-4">المستخدم</TableHead>
            <TableHead>التقييم</TableHead>
            <TableHead>على</TableHead>
            <TableHead>المعرض</TableHead>
            <TableHead>التعليق</TableHead>
            <TableHead className="text-center">الحالة</TableHead>
            <TableHead className="text-center">التاريخ</TableHead>
            <TableHead className="text-center">الإجراء</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isLoading ? (
            <TableRow>
              <TableCell colSpan={8} className="py-10 text-center text-sm">
                جاري التحميل...
              </TableCell>
            </TableRow>
          ) : isError ? (
            <TableRow>
              <TableCell colSpan={8} className="py-10 text-center text-sm">
                تعذر تحميل التقييمات حاليًا
              </TableCell>
            </TableRow>
          ) : items.length > 0 ? (
            items.map((review) => (
              <ReviewsTableRow key={review.id} review={review} />
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={8} className="py-10 text-center text-sm">
                لا يوجد حاليًا
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
      <SharedPagination
        paginationLabel={"تقييماً مسجلاً"}
        currentPage={page}
        totalItems={total}
        pageSize={10}
        onPageChange={(newPage) => setParams({ page: newPage })}
        className="pt-3 pb-0"
      />
      <p className="flex items-center gap-1 pt-3 text-xs font-normal text-text-secondary leading-5">
        <Info className="size-3.5 shrink-0 text-accent" />
        التقييمات المنشورة فقط هي التي تحتسب في متوسط التقييم العام (Average
        Rating) وإجمالي عدد التقييمات، بينما لا تؤثر التقييمات المعلقة أو
        المرفوضة أو المخفية في المعدل الحسابي العام لأي غرفة أو معرض.
      </p>
    </section>
  );
};
