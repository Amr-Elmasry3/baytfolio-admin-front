import { useState } from "react";
import {
  useMutation,
  useQueries,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import {
  fetchRolePermissions,
  fetchRoles,
  updateRolePermissions,
} from "../api/roles.api";
import { toast } from "@/shared/lib/toast";
import { parseApiError } from "@/shared/api/api-error";
import type { TeamUserRole } from "../types/users-and-permissions.types";

export const usePermissionsPanel = () => {
  const [selectedRole, setSelectedRole] =
    useState<TeamUserRole>("commercial_admin");
  const [drafts, setDrafts] = useState<Partial<Record<TeamUserRole, string[]>>>(
    {},
  );
  const queryClient = useQueryClient();

  const rolesQuery = useQuery({
    queryKey: ["admin-staff-roles"],
    queryFn: fetchRoles,
  });
  const roles = rolesQuery.data ?? [];

  const permissionQueries = useQueries({
    queries: roles.map((role) => ({
      queryKey: ["admin-role-permissions", role.role],
      queryFn: () => fetchRolePermissions(role.role),
    })),
  });

  const selectedIndex = roles.findIndex((role) => role.role === selectedRole);
  const selectedData =
    selectedIndex >= 0 ? permissionQueries[selectedIndex]?.data : undefined;
  const savedPermissions = selectedData?.granted ?? [];
  const draftPermissions = drafts[selectedRole] ?? savedPermissions;

  const grantedCounts = Object.fromEntries(
    roles.map((role, index) => [
      role.role,
      drafts[role.role]?.length ??
        permissionQueries[index]?.data?.granted.length ??
        0,
    ]),
  ) as Record<TeamUserRole, number>;

  const saveMutation = useMutation({
    mutationFn: (permissions: string[]) =>
      updateRolePermissions(selectedRole, permissions),
    onSuccess: () => {
      toast.success("تم حفظ صلاحيات الدور بنجاح");
      queryClient.invalidateQueries({
        queryKey: ["admin-role-permissions", selectedRole],
      });
      setDrafts((current) => ({ ...current, [selectedRole]: undefined }));
    },
    onError: (error) => toast.error(parseApiError(error).message),
  });

  return {
    roles,
    selectedRole,
    selectedRoleData: roles[selectedIndex],
    groups: selectedData?.groups ?? [],
    draftPermissions,
    savedPermissions,
    grantedCounts,
    isLoading:
      rolesQuery.isLoading || permissionQueries.some((q) => q.isLoading),
    isSaving: saveMutation.isPending,
    setSelectedRole,
    updateDraftPermissions: (permissions: string[]) =>
      setDrafts((current) => ({ ...current, [selectedRole]: permissions })),
    saveRolePermissions: (permissions: string[]) =>
      saveMutation.mutate(permissions),
  };
};
