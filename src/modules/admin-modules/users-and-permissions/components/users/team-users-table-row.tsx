import { Badge } from "@/shared/components/ui";
import { BtnV2, TableCell, TableRow } from "@/shared/components/common";
import { UserIdentityCell } from "../../atoms/users-table/user-identity-cell";
import { UserDialog } from "./user-dialog";

import { Pencil, Power } from "lucide-react";

import {
  teamUserRoleBadgeClasses,
  teamUserStatusBadgeClasses,
} from "../../constants/users-and-permissions.constants";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toggleStaffStatus } from "../../api/staff.api";
import { toast } from "@/shared/lib/toast";
import { parseApiError } from "@/shared/api/api-error";

import type { TeamUser } from "../../types/users-and-permissions.types";

interface TeamUsersTableRowProps {
  user: TeamUser;
}

export const TeamUsersTableRow = ({ user }: TeamUsersTableRowProps) => {
  const queryClient = useQueryClient();
  const toggleMutation = useMutation({
    mutationFn: () => toggleStaffStatus(user),
    onSuccess: () => {
      toast.success(
        user.status === "active"
          ? "تم تعطيل الحساب بنجاح"
          : "تم تفعيل الحساب بنجاح",
      );
      queryClient.invalidateQueries({ queryKey: ["admin-staff"] });
    },
    onError: (error) => toast.error(parseApiError(error).message),
  });
  return (
    <TableRow>
      {/* Identity */}
      <TableCell className="min-w-60 ps-4">
        <UserIdentityCell user={user} />
      </TableCell>

      {/* Email */}
      <TableCell>{user.email}</TableCell>

      {/* Role */}
      <TableCell className="text-center">
        <Badge
          variant="outline"
          className={`whitespace-nowrap border-transparent px-3 py-1 font-inter text-[11px] font-medium ${teamUserRoleBadgeClasses[user.role]}`}
        >
          {user.roleLabel}
        </Badge>
      </TableCell>

      {/* Status */}
      <TableCell className="text-center">
        <Badge
          variant="outline"
          className={`whitespace-nowrap border-transparent px-3 py-1 text-[11px] font-medium ${teamUserStatusBadgeClasses[user.status]}`}
        >
          {user.statusLabel}
        </Badge>
      </TableCell>

      {/* Last Login */}
      <TableCell className="text-[11px]">{user.lastLogin}</TableCell>

      {/* Actions */}
      <TableCell>
        <div className="flex items-center justify-center gap-2">
          <UserDialog
            mode={"update"}
            dialogTrigger={
              <BtnV2
                type="button"
                size="sm"
                variant="background"
                aria-label={`تعديل بيانات ${user.name}`}
              >
                <Pencil className="size-3.5" />
                تعديل
              </BtnV2>
            }
            user={user}
          />

          {!(user.role === "super_admin" && user.status === "active") && (
            <BtnV2
              type="button"
              size="sm"
              variant={user.status === "active" ? "destructive" : "success"}
              aria-label={
                user.status === "active"
                  ? `تعطيل حساب ${user.name}`
                  : `تفعيل حساب ${user.name}`
              }
              disabled={toggleMutation.isPending}
              onClick={() => toggleMutation.mutate()}
            >
              <Power className="size-3.5" />
              {user.status === "active" ? "تعطيل" : "تفعيل"}
            </BtnV2>
          )}
        </div>
      </TableCell>
    </TableRow>
  );
};
