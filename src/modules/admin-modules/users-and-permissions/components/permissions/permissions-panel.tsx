import { usePermissionsPanel } from "../../hooks/use-permissions-panel";
import { PermissionsAside } from "./permissions-aside";
import { PermissionsRoleEditor } from "./permissions-role-editor";

export const PermissionsPanel = () => {
  const panel = usePermissionsPanel();

  if (panel.isLoading || !panel.selectedRoleData) {
    return (
      <p className="py-10 text-center text-sm text-text-muted">
        {panel.isLoading ? "جاري التحميل..." : "لا يوجد حاليًا"}
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
      <div className="md:col-span-4 ">
        <PermissionsAside
          roles={panel.roles}
          selectedRole={panel.selectedRole}
          grantedCounts={panel.grantedCounts}
          onRoleSelect={panel.setSelectedRole}
        />
      </div>
      <main className="md:col-span-8 min-w-0">
        <PermissionsRoleEditor
          key={panel.selectedRole}
          role={panel.selectedRoleData}
          groups={panel.groups}
          permissions={panel.draftPermissions}
          savedPermissions={panel.savedPermissions}
          isSaving={panel.isSaving}
          onDraftChange={panel.updateDraftPermissions}
          onSave={panel.saveRolePermissions}
        />
      </main>
    </div>
  );
};
