import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/components/common";
import { TeamUsersTableRow } from "./team-users-table-row";

import type { TeamUser } from "../../types/users-and-permissions.types";

interface TeamUsersTableProps {
  users: TeamUser[];
  isLoading?: boolean;
}

export const TeamUsersTable = ({ users, isLoading }: TeamUsersTableProps) => {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="ps-4">المستخدم</TableHead>
          <TableHead>البريد الإلكتروني</TableHead>
          <TableHead className="text-center">الدور الإداري</TableHead>
          <TableHead className="text-center">الحالة</TableHead>
          <TableHead className="text-center">آخر دخول</TableHead>
          <TableHead className="text-center">إجراءات</TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        {users.length === 0 ? (
          <TableRow>
            <TableHead
              colSpan={6}
              className="py-10 text-center text-text-muted"
            >
              {isLoading ? "جاري التحميل..." : "لا يوجد حاليًا"}
            </TableHead>
          </TableRow>
        ) : (
          users.map((user) => <TeamUsersTableRow key={user.id} user={user} />)
        )}
      </TableBody>
    </Table>
  );
};
