import {
  SharedPagination,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/components/common";
import { PromotionsFilters } from "../promotions-filters";
import { PromotionsRequestsTableRow } from "./promotions-requests-table-row";

import { useQueryStates } from "nuqs";
import { promotionsParams } from "../../utils/promotions-params";
import { usePromotions } from "../../hooks/use-promotions";

const pageSize = 10;

export const PromotionsRequests = () => {
  const [{ page }, setParams] = useQueryStates(promotionsParams);
  const { requests, requestsTotal, isLoading, isError } = usePromotions();

  return (
    <div className="promotions-requests">
      <PromotionsFilters />

      <Table className="min-w-300">
        <TableHeader className="bg-background/60">
          <TableRow className="hover:bg-transparent">
            <TableHead className="ps-4">نوع الترويج</TableHead>

            <TableHead>المحتوى / الإعلان</TableHead>

            <TableHead>المعرض</TableHead>

            <TableHead>المدة</TableHead>

            <TableHead>سعر اليوم</TableHead>

            <TableHead>إجمالي الطلب</TableHead>

            <TableHead>تاريخ الطلب</TableHead>

            <TableHead className="text-center">الحالة</TableHead>

            <TableHead className="text-center">الإجراء</TableHead>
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
          ) : requests.length > 0 ? (
            requests.map((request) => (
              <PromotionsRequestsTableRow key={request.id} request={request} />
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
        paginationLabel="طلبات ترويج"
        currentPage={page}
        totalItems={requestsTotal}
        pageSize={pageSize}
        onPageChange={(newPage) => setParams({ page: newPage })}
        className="pt-3 pb-0"
      />
    </div>
  );
};
