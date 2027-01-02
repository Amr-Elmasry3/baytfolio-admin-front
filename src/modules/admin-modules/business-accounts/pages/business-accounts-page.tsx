import { SharedPagination } from "@/shared/components/common";
import { BusinessAccountsFilters } from "../components/business-accounts-filters";
import { BusinessAccountsTable } from "../components/business-accounts-table";
import { useBusinessAccounts } from "../hooks/use-business-accounts";

export const BusinessAccountsPage = () => {
  const { items, total, page, setParams, isLoading, isError } =
    useBusinessAccounts();

  return (
    <div className="business-accounts-page space-y-4">
      <BusinessAccountsFilters />
      {isLoading ? (
        <section className="rounded-2xl bg-card px-5 py-10 text-center text-sm shadow-sm">
          جاري التحميل...
        </section>
      ) : isError ? (
        <section className="rounded-2xl bg-card px-5 py-10 text-center text-sm shadow-sm">
          تعذر تحميل الحسابات التجارية حاليًا
        </section>
      ) : (
        <BusinessAccountsTable accounts={items} />
      )}
      <SharedPagination
        paginationLabel="حساباً تجارياً"
        currentPage={page}
        totalItems={total}
        pageSize={10}
        onPageChange={(newPage) => setParams({ page: newPage })}
        className="pt-3 pb-0"
      />
    </div>
  );
};
