import { RoleEditorFooter } from "../../atoms/permissions-panel/role-editor-footer";
import { RoleEditorHeader } from "../../atoms/permissions-panel/role-editor-header";
import { PermissionGroupCard } from "./permission-group-card";

import { usePermissionsRoleEditor } from "../../hooks/use-permissions-role-editor";

import type {
  PermissionGroupDefinition,
  RoleSummary,
} from "../../types/users-and-permissions.types";

interface PermissionsRoleEditorProps {
  role: RoleSummary;
  groups: PermissionGroupDefinition[];
  permissions: string[];
  savedPermissions: string[];
  isSaving: boolean;
  onDraftChange: (permissions: string[]) => void;
  onSave: (permissions: string[]) => void;
}

export const PermissionsRoleEditor = (props: PermissionsRoleEditorProps) => {
  const {
    formId,
    isSuperAdmin,
    selectedPermissions,
    selectedPermissionSet,
    hasUnsavedChanges,
    allEditablePermissionsSelected,
    control,
    toggleAll,
    restoreDefaults,
    discardChanges,
    submitForm,
  } = usePermissionsRoleEditor(props);

  return (
    <form id={formId} className="space-y-4" onSubmit={submitForm}>
      <RoleEditorHeader
        role={props.role}
        isSuperAdmin={isSuperAdmin}
        selectedPermissionCount={selectedPermissions.length}
        allEditablePermissionsSelected={allEditablePermissionsSelected}
        onToggleAll={toggleAll}
        onRestoreDefaults={restoreDefaults}
      />

      <div className="space-y-3">
        {props.groups.map((group) => (
          <PermissionGroupCard
            key={group.key}
            group={group}
            control={control}
            enabledPermissions={selectedPermissionSet}
            onDraftChange={props.onDraftChange}
            disabled={isSuperAdmin}
          />
        ))}
      </div>

      <RoleEditorFooter
        formId={formId}
        hasUnsavedChanges={hasUnsavedChanges}
        isSuperAdmin={isSuperAdmin}
        isSaving={props.isSaving}
        onDiscardChanges={discardChanges}
      />
    </form>
  );
};
