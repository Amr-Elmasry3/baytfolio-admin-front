import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { BusinessAccountHeader } from "../components/business-account-header";
import { BusinessLimitCard } from "../components/business-limit-card";
import { BusinessLimitsEditor } from "../components/business-limits-editor";
import { VendorDashboardPreview } from "../components/vendor-account/vendor-dashboard-preview";
import { useBusinessAccountDetails } from "../hooks/use-business-accounts";

const BackLink = () => (
  <Link
    to="/admin/business-accounts"
    className="inline-flex h-9 items-center gap-2 self-start rounded-md border border-border-subtle bg-card px-3 text-sm text-users-text-detail transition hover:bg-background"
  >
    <ArrowRight size={16} />
    العودة إلى الحسابات التجارية
  </Link>
);

export const BusinessAccountDetailsPage = () => {
  const {
    account,
    adminLimits,
    vendorLimits,
    isLoading,
    isError,
    isApiConfigured,
  } = useBusinessAccountDetails();

  if (isLoading || isError || !account) {
    return (
      <div className="space-y-4">
        <BackLink />
        <section className="rounded-2xl bg-card px-5 py-10 text-center text-sm shadow-sm">
          {isLoading
            ? "جاري التحميل..."
            : isError
              ? "تعذر تحميل الحساب التجاري حاليًا"
              : "الحساب التجاري غير موجود"}
        </section>
      </div>
    );
  }

  return (
    <div className="business-account-details-page space-y-4">
      <BackLink />
      <BusinessAccountHeader account={account} />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {adminLimits.map((limit) => (
          <BusinessLimitCard key={limit.key} limit={limit} />
        ))}
      </div>
      {isApiConfigured && (
        <BusinessLimitsEditor
          key={`${account.id}-${account.maxRooms}-${account.maxPackages}`}
          account={account}
        />
      )}
      <VendorDashboardPreview account={account} limits={vendorLimits} />
    </div>
  );
};
