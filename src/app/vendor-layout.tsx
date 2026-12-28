import { DashboardLayout } from "@/shared/components/layouts";
import { vendorSidebarLinks } from "@/shared/constants/vendor-sidebar.constants";
import { RequireAuth } from "@/modules/auth";
import { useAuthStore } from "@/shared/store/auth-store";
import { headerUserFromSession } from "@/shared/utils/header-user";

export const VendorLayout = () => {
  const session = useAuthStore((state) => state.session);

  return (
    <RequireAuth area="vendor">
      <DashboardLayout
        sidebar={{
          brand: {
            title: "بيت فوليو",
            badge: "بوابة الشركاء",
            subtitle: "BAYTFOLIO PARTNER PORTAL",
          },
          groups: vendorSidebarLinks,
          footer: { label: "بيئة التشغيل المباشرة", status: "مستقر" },
        }}
        header={{
          user: headerUserFromSession(session, {
            name: "أحمد الخالد",
            role: "المالك / Owner",
            initials: "أخ",
          }),
          showroom: { name: "أثاث تراك", statusLabel: "معرض نشط" },
        }}
      />
    </RequireAuth>
  );
};
