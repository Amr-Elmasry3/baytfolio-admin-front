import type { TeamUser } from "../types/users-and-permissions.types";

export const exportStaffCsv = (users: TeamUser[]) => {
  const rows: (string | number)[][] = [
    ["المستخدم", "البريد الإلكتروني", "الدور الإداري", "الحالة", "آخر دخول"],
    ...users.map((user) => [
      user.name,
      user.email,
      user.roleLabel,
      user.statusLabel,
      user.lastLogin,
    ]),
  ];
  const csvContent = rows
    .map((row) =>
      row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(","),
    )
    .join("\r\n");
  const blob = new Blob(["\uFEFF", csvContent], {
    type: "text/csv;charset=utf-8;",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "baytfolio-admin-staff.csv";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
};
