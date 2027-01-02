import {
  ShowroomsFilters,
  ShowroomsHeader,
  ShowroomsPagination,
  ShowroomsStats,
  ShowroomsTable,
} from "../components";
import { useShowroomsPage } from "../hooks/use-showrooms-page";

export default function ShowroomsPage() {
  const {
    filters,
    displayPage,
    totalPages,
    totalItems,
    pageSize,
    paginatedShowrooms,
    kpis,
    isLoading,
    isError,
    handleExportCsv,
    handleFiltersChange,
    handleReset,
    handlePageSizeChange,
    handlePageChange,
  } = useShowroomsPage();

  return (
    <div dir="rtl" className="space-y-5">
      <ShowroomsHeader onExportClick={handleExportCsv} />
      <ShowroomsStats kpis={kpis} />
      <ShowroomsFilters
        filters={filters}
        onFiltersChange={handleFiltersChange}
        onReset={handleReset}
      />
      {isLoading ? (
        <p className="py-10 text-center text-sm text-text-muted">
          جاري تحميل المعارض...
        </p>
      ) : isError ? (
        <p className="py-10 text-center text-sm text-text-muted">
          تعذر تحميل المعارض حاليًا، حاول مرة أخرى لاحقًا
        </p>
      ) : (
        <ShowroomsTable showrooms={paginatedShowrooms} />
      )}
      <ShowroomsPagination
        currentPage={displayPage}
        totalPages={totalPages}
        totalItems={totalItems}
        pageSize={pageSize}
        onPageChange={handlePageChange}
        onPageSizeChange={handlePageSizeChange}
      />
    </div>
  );
}
