import { TeamUsersTable } from "./team-users-table";
import { UsersPanelFilters } from "./users-panel-filters";
import { UsersPanelStats } from "./users-panel-stats";
import { BtnV2, SharedPagination } from "@/shared/components/common";
import { UserDialog } from "./user-dialog";

import { Download, UserPlus } from "lucide-react";

import { useQuery } from "@tanstack/react-query";
import { useQueryStates } from "nuqs";
import { usersAndPermissionsParams } from "../../utils/users-and-permissions-params";
import { fetchStaff, fetchStaffStats } from "../../api/staff.api";
import { exportStaffCsv } from "../../utils/export-staff-csv";

export const UsersPanel = () => {
  const [{ page, search, role, status }, setParams] = useQueryStates(
    usersAndPermissionsParams,
  );
  const query = useQuery({
    queryKey: ["admin-staff", search, role, status, page],
    queryFn: () => fetchStaff({ search, role, status, page }),
  });
  const statsQuery = useQuery({
    queryKey: ["admin-staff-stats"],
    queryFn: fetchStaffStats,
  });
  const items = query.data?.items ?? [];

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-base font-bold text-primary">قائمة المستخدمين</h2>
          <p className="mt-1 text-xs text-text-secondary">
            إدارة الحسابات الإدارية وأدوارها وصلاحيات الوصول إلى بوابة النظام.
          </p>
        </div>
        <div className="max-md:flex-1 flex flex-wrap items-center max-md:justify-end gap-2">
          <BtnV2
            type="button"
            variant="white"
            onClick={() => exportStaffCsv(items)}
          >
            <Download className="size-4" />
            تصدير السجل
          </BtnV2>
          <UserDialog
            mode={"create"}
            dialogTrigger={
              <BtnV2 type="button">
                <UserPlus className="size-4" />
                إضافة مستخدم إداري
              </BtnV2>
            }
          />
        </div>
      </div>

      <UsersPanelStats stats={statsQuery.data} />
      <UsersPanelFilters />
      {query.isError ? (
        <p className="py-10 text-center text-sm text-text-muted">
          تعذر تحميل المستخدمين، حاول مرة أخرى لاحقًا.
        </p>
      ) : (
        <TeamUsersTable users={items} isLoading={query.isLoading} />
      )}
      <SharedPagination
        paginationLabel="مستخدم إداري"
        currentPage={page}
        totalItems={query.data?.total ?? 0}
        pageSize={10}
        onPageChange={(nextPage) => setParams({ page: nextPage })}
        className="pt-0"
      />
    </div>
  );
};
