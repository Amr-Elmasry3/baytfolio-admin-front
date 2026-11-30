import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/shared/components/ui";
import { usePagination } from "@/shared/hooks/use-pagination";

interface ActivityLogPaginationProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  pageSize: number;
  onPageChange: (page: number) => void;
}

export const ActivityLogPagination = ({
  currentPage,
  totalPages,
  totalItems,
  pageSize,
  onPageChange,
}: ActivityLogPaginationProps) => {
  const { pages, from, to, isFirst, isLast, goToPage, goToPrevious, goToNext } =
    usePagination({
      currentPage,
      totalPages,
      totalItems,
      pageSize,
      onPageChange,
    });

  if (totalItems === 0) return null;

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
      <p className="text-xs font-medium text-text-secondary">
        عرض{" "}
        <span className="font-semibold text-primary">
          {from} – {to}
        </span>{" "}
        من إجمالي{" "}
        <span className="font-semibold text-primary">{totalItems}</span> عملية
        مسجلة
      </p>

      <Pagination className="mx-0 w-auto">
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              href="#"
              text="السابق"
              onClick={goToPrevious}
              aria-disabled={isFirst}
              className={isFirst ? "pointer-events-none opacity-50" : ""}
            />
          </PaginationItem>

          {pages.map((item, index) =>
            typeof item === "number" ? (
              <PaginationItem key={item}>
                <PaginationLink
                  href="#"
                  isActive={item === currentPage}
                  onClick={(event) => goToPage(item, event)}
                >
                  {item}
                </PaginationLink>
              </PaginationItem>
            ) : (
              <PaginationItem key={`ellipsis-${index}`}>
                <PaginationEllipsis />
              </PaginationItem>
            ),
          )}

          <PaginationItem>
            <PaginationNext
              href="#"
              text="التالي"
              onClick={goToNext}
              aria-disabled={isLast}
              className={isLast ? "pointer-events-none opacity-50" : ""}
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
};
