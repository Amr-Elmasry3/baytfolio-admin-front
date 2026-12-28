import { DashboardLayout } from "@/shared/components/layouts";
import { sidebarLinks } from "@/shared/constants/sidebar.constants";
import { RequireAuth } from "@/modules/auth";
import { useAuthStore } from "@/shared/store/auth-store";
import { headerUserFromSession } from "@/shared/utils/header-user";

export const AdminLayout = () => {
  const session = useAuthStore((state) => state.session);

  return (
    <RequireAuth area="admin">
      <DashboardLayout
        sidebar={{
          brand: {
            title: "BaytFolio",
            badge: "ADMIN",
            subtitle: "بوابة الإدارة المركزية",
          },
          groups: sidebarLinks,
        }}
        header={{
          user: headerUserFromSession(session, {
            name: "إبراهيم المهدي",
            role: "المسؤول الأعلى",
            initials: "كم",
          }),
          // Hidden until the backend ships notification endpoints.
          showNotifications: false,
        }}
      />
    </RequireAuth>
  );
};
