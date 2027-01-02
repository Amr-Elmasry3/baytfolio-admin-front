import { SharedPagination } from "@/shared/components/common";
import { BusinessAccountHeader } from "../components/business-account-header";
import { BusinessAccountsFilters } from "../components/business-accounts-filters";
import { BusinessLimitCard } from "../components/business-limit-card";
import { BusinessLimitsEditor } from "../components/business-limits-editor";
import { VendorDashboardPreview } from "../components/vendor-account/vendor-dashboard-preview";
import { useBusinessAccounts } from "../hooks/use-business-accounts";

export const BusinessAccountsPage = () => {
  const {
    account,
    selected,
    adminLimits,
    vendorLimits,
    total,
    page,
    setParams,
    isLoading,
    isError,
    isApiConfigured,
  } = useBusinessAccounts();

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
      ) : !account ? (
        <section className="rounded-2xl bg-card px-5 py-10 text-center text-sm shadow-sm">
          لا يوجد حاليًا
        </section>
      ) : (
        <>
          <BusinessAccountHeader account={account} />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {adminLimits.map((limit) => (
              <BusinessLimitCard key={limit.key} limit={limit} />
            ))}
          </div>
          {isApiConfigured && selected && (
            <BusinessLimitsEditor
              key={`${selected.id}-${selected.maxRooms}-${selected.maxPackages}`}
              account={selected}
            />
          )}
          <VendorDashboardPreview account={account} limits={vendorLimits} />
        </>
      )}
      <SharedPagination
        paginationLabel="حساباً تجارياً"
        currentPage={page}
        totalItems={total}
        pageSize={10}
        onPageChange={(newPage) => setParams({ page: newPage, accountId: "" })}
        className="pt-3 pb-0"
      />
    </div>
  );
};
