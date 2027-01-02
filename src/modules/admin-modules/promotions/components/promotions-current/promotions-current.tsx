import {
  SharedPagination,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/components/common";
import { PromotionsCurrentTableRow } from "./promotions-current-table-row";
import { PromotionsFilters } from "../promotions-filters";

import { useQueryStates } from "nuqs";

import { promotionsParams } from "../../utils/promotions-params";
import { usePromotions } from "../../hooks/use-promotions";

const pageSize = 10;

export const PromotionsCurrent = () => {
  const [{ page }, setParams] = useQueryStates(promotionsParams);
  const { current, currentTotal, isLoading, isError } = usePromotions();

  return (
    <div className="promotions-current">
      <PromotionsFilters />

      <Table className="min-w-300">
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead className="ps-4">نوع الترويج</TableHead>

            <TableHead>المحتوى / الإعلان</TableHead>

            <TableHead>المعرض</TableHead>

            <TableHead>تاريخ البدء</TableHead>

            <TableHead>تاريخ النهاية</TableHead>

            <TableHead>الوقت المتبقي</TableHead>

            <TableHead>سعر اليوم</TableHead>

            <TableHead>إجمالي القيمة</TableHead>

            <TableHead className="text-center">الحالة</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {isLoading ? (
            <TableRow>
              <TableCell colSpan={9} className="py-10 text-center text-sm">
                جاري التحميل...
              </TableCell>
            </TableRow>
          ) : isError ? (
            <TableRow>
              <TableCell colSpan={9} className="py-10 text-center text-sm">
                تعذر تحميل البيانات حاليًا
              </TableCell>
            </TableRow>
          ) : current.length > 0 ? (
            current.map((promotion) => (
              <PromotionsCurrentTableRow
                key={promotion.id}
                promotion={promotion}
              />
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={9} className="py-10 text-center text-sm">
                لا يوجد حاليًا
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>

      <SharedPagination
        paginationLabel="ترويجات نشطة"
        currentPage={page}
        totalItems={currentTotal}
        pageSize={pageSize}
        onPageChange={(newPage) => setParams({ page: newPage })}
        className="pt-3 pb-0"
      />
    </div>
  );
};
