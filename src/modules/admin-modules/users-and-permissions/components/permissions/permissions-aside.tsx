import { RoleCard } from "../../atoms/permissions-panel/role-card";
import { Badge } from "@/shared/components/ui";

import { ShieldAlert } from "lucide-react";

import type {
  RoleSummary,
  TeamUserRole,
} from "../../types/users-and-permissions.types";

interface PermissionsAsideProps {
  roles: RoleSummary[];
  selectedRole: TeamUserRole;
  grantedCounts: Record<TeamUserRole, number>;
  onRoleSelect: (role: TeamUserRole) => void;
}

export const PermissionsAside = ({
  roles,
  selectedRole,
  grantedCounts,
  onRoleSelect,
}: PermissionsAsideProps) => {
  return (
    <aside className="space-y-3">
      <section className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-bold text-primary">الأدوار المعتمدة</h2>

            <p className="mt-1 text-[10px] text-text-secondary">
              اختر الدور لعرض صلاحياته وتعديلها.
            </p>
          </div>

          <Badge variant="outline" className="shrink-0 text-[10px]">
            {roles.length} أدوار
          </Badge>
        </div>

        <div className="space-y-2">
          {roles.map((role) => (
            <RoleCard
              key={role.role}
              role={role}
              selected={role.role === selectedRole}
              activePermissionCount={grantedCounts[role.role] ?? 0}
              onSelect={() => onRoleSelect(role.role)}
            />
          ))}
        </div>
      </section>

      <div className="rounded-xl border border-border bg-background/70 p-3">
        <div className="flex items-center gap-2">
          <ShieldAlert className="size-4 shrink-0 text-primary" />

          <h3 className="text-[11px] font-bold text-primary">
            ملاحظة أمنية مؤسسية
          </h3>
        </div>

        <p className="mt-2 text-[10px] leading-5 text-text-secondary">
          يعتمد النظام في الإصدار الحالي على الأدوار المعتمدة فقط. صلاحيات إدارة
          المستخدمين والأدوار محمية ومقصورة على Super Admin.
        </p>
      </div>
    </aside>
  );
};
