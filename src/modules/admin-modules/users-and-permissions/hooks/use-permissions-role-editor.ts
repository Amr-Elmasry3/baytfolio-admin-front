import { zodResolver } from "@hookform/resolvers/zod";
import { useId } from "react";
import { useForm, useWatch } from "react-hook-form";

import {
  permissionsFormSchema,
  type PermissionsFormInput,
  type PermissionsFormValues,
} from "../schemas/permissions-form.schema";
import { toast } from "@/shared/lib/toast";
import type {
  PermissionGroupDefinition,
  RoleSummary,
} from "../types/users-and-permissions.types";

interface UsePermissionsRoleEditorOptions {
  role: RoleSummary;
  groups: PermissionGroupDefinition[];
  permissions: string[];
  savedPermissions: string[];
  onDraftChange: (permissions: string[]) => void;
  onSave: (permissions: string[]) => void;
}

export const usePermissionsRoleEditor = ({
  role,
  groups,
  permissions,
  savedPermissions,
  onDraftChange,
  onSave,
}: UsePermissionsRoleEditorOptions) => {
  const formId = useId().replace(/:/g, "");
  const isSuperAdmin = role.role === "super_admin";
  const form = useForm<PermissionsFormInput, unknown, PermissionsFormValues>({
    resolver: zodResolver(permissionsFormSchema),
    defaultValues: { permissions },
  });
  const selectedPermissions =
    useWatch({ control: form.control, name: "permissions" }) ?? [];
  const selectedPermissionSet = new Set(selectedPermissions);
  const hasUnsavedChanges =
    selectedPermissions.length !== savedPermissions.length ||
    selectedPermissions.some((key) => !savedPermissions.includes(key));
  const allKeys = groups.flatMap((group) =>
    group.permissions.map((permission) => permission.key),
  );
  const editableKeys = allKeys.filter(
    (key) => !isSuperAdmin && key !== "manage admin users",
  );
  const editableSet = new Set(editableKeys);
  const allEditablePermissionsSelected =
    editableKeys.length > 0 &&
    editableKeys.every((key) => selectedPermissionSet.has(key));

  const updatePermissions = (next: string[]) => {
    form.setValue("permissions", next, {
      shouldDirty: true,
      shouldValidate: true,
    });
    onDraftChange(next);
  };

  return {
    formId,
    isSuperAdmin,
    selectedPermissions,
    selectedPermissionSet,
    hasUnsavedChanges,
    allEditablePermissionsSelected,
    control: form.control,
    toggleAll: () =>
      updatePermissions(
        allEditablePermissionsSelected
          ? selectedPermissions.filter((key) => !editableSet.has(key))
          : [...new Set([...selectedPermissions, ...editableKeys])],
      ),
    restoreDefaults: () =>
      toast.info("استعادة الصلاحيات الافتراضية غير متاحة حاليًا"),
    discardChanges: () => {
      form.reset({ permissions: savedPermissions });
      onDraftChange(savedPermissions);
    },
    submitForm: form.handleSubmit((values) => onSave(values.permissions)),
  };
};
