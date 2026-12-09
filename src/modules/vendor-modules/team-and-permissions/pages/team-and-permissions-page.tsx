import { BtnV2, PagesHeading } from "@/shared/components/common";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/shared/components/ui";
import { AddMemberDialog } from "../components/team/add-member-dialog";
import { TeamFilters } from "../components/team/team-filters";
import { TeamTable } from "../components/team/team-table";
import { CreateRoleDialog } from "../components/roles/create-role-dialog";
import { RoleDetails } from "../components/roles/role-details";
import { RolesList } from "../components/roles/roles-list";

import { ChevronLeft, UserPlus } from "lucide-react";

import { teamTabs } from "../constants/team-and-permissions.constants";
import { useTeamAndPermissions } from "../hooks/use-team-and-permissions";

import type { TeamTab } from "../types/team-and-permissions.types";

export const TeamAndPermissionsPage = () => {
  const {
    params,
    selectedRole,
    onTabChange,
    onOpenDialog,
    onCloseDialog,
    onSelectRole,
  } = useTeamAndPermissions();

  const isRolesTab = params.tab === "roles";

  return (
    <div>
      <nav
        aria-label="مسار التنقل"
        className="flex items-center gap-1 pb-3 text-xs font-medium text-text-secondary"
      >
        <span>الإدارة</span>
        <ChevronLeft className="size-3.5" />
        <span className="font-bold text-text-primary">الفريق والصلاحيات</span>
      </nav>

      <PagesHeading
        title="الفريق والصلاحيات"
        description={
          isRolesTab
            ? "إدارة أعضاء فريق المعرض وتحديد صلاحياتهم حسب أدوارهم التشغيلية المعتمدة."
            : "إدارة أعضاء فريق المعرض وتحديد صلاحياتهم حسب أدوارهم."
        }
        badge={isRolesTab ? "4 أدوار مسجلة" : undefined}
      >
        <BtnV2 type="button" onClick={() => onOpenDialog("add-member")}>
          <UserPlus />
          دعوة عضو
        </BtnV2>
      </PagesHeading>

      <Tabs
        value={params.tab}
        onValueChange={(value) => onTabChange(value as TeamTab)}
      >
        <TabsList
          variant="line"
          className="flex w-full justify-start gap-6 rounded-none border-0 border-b border-border p-0"
        >
          {teamTabs.map((tab) => (
            <TabsTrigger
              key={tab.value}
              value={tab.value}
              className="rounded-none bg-transparent px-1 py-2.5 font-semibold text-text-secondary hover:bg-transparent hover:text-text-primary data-active:bg-transparent data-active:text-text-primary"
            >
              {tab.value === "roles" && params.tab === "roles" && (
                <span className="size-1.5 rounded-full bg-badge-warning-fg" />
              )}
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="team" className="mt-4">
          <section className="space-y-4 rounded-2xl border border-border bg-white p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-text-primary">
                  أعضاء الفريق
                </h2>
                <p className="mt-1 text-xs leading-5 text-text-secondary">
                  الأعضاء الذين يمكنهم الوصول إلى لوحة تحكم المعرض حسب صلاحيات
                  أدوارهم.
                </p>
              </div>
              <span className="rounded-full border border-border bg-background px-3 py-1 text-xs font-semibold text-text-secondary">
                3 أعضاء · 1 دعوة معلقة
              </span>
            </div>

            <TeamFilters />
            <TeamTable />
          </section>
        </TabsContent>

        <TabsContent value="roles" className="mt-4">
          <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[320px_1fr]">
            <RolesList
              selectedRoleId={selectedRole.id}
              onSelectRole={onSelectRole}
              onCreateRole={() => onOpenDialog("create-role")}
            />
            <RoleDetails role={selectedRole} />
          </div>
        </TabsContent>
      </Tabs>

      <AddMemberDialog
        key={params.dialog === "add-member" ? "add-member-open" : "add-member"}
        open={params.dialog === "add-member"}
        onClose={onCloseDialog}
      />

      <CreateRoleDialog
        key={
          params.dialog === "create-role" ? "create-role-open" : "create-role"
        }
        open={params.dialog === "create-role"}
        onClose={onCloseDialog}
      />
    </div>
  );
};
