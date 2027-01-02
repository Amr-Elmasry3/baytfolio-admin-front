import { Eye } from "lucide-react";
import { useNavigate } from "react-router";
import { BtnV2 } from "@/shared/components/common";
import { Badge } from "@/shared/components/ui";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/components/ui/table";
import type { CommercialAccount } from "../api/business-accounts.api";

const headings = [
  "الحساب التجاري",
  "رقم العقد",
  "حالة العقد",
  "التوثيق",
  "الغرف",
  "الباقات",
  "نهاية العقد",
  "الإجراءات",
];

const usage = (account: CommercialAccount, key: "rooms" | "packages") => {
  const limit = account.adminLimits.find((item) => item.key === key);
  if (!limit || limit.used === null || limit.total === null) return "—";
  return `${limit.used} / ${limit.total}`;
};

export const BusinessAccountsTable = ({
  accounts,
}: {
  accounts: CommercialAccount[];
}) => {
  const navigate = useNavigate();
  return (
    <div className="overflow-hidden rounded-lg border border-users-panel-border bg-users-surface">
      <div className="overflow-x-auto">
        <Table className="w-full min-w-[1050px] text-right">
          <TableHeader className="bg-users-table-header text-xs text-users-text-muted">
            <TableRow>
              {headings.map((heading, index) => (
                <TableHead
                  key={heading}
                  className={`px-5 py-4 font-medium ${index === headings.length - 1 ? "text-center" : ""}`}
                >
                  {heading}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody className="divide-y divide-users-table-divider">
            {accounts.length > 0 ? (
              accounts.map((account) => (
                <TableRow
                  key={account.id}
                  onClick={() => navigate(String(account.id))}
                  className="cursor-pointer transition-colors hover:bg-users-surface-row-hover"
                >
                  <TableCell presentation="standard">
                    <div className="flex items-center gap-3">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary font-bold text-primary-foreground">
                        {account.avatarLetter}
                      </span>
                      <span className="font-semibold">{account.name}</span>
                    </div>
                  </TableCell>
                  <TableCell presentation="secondary">
                    {account.reference}
                  </TableCell>
                  <TableCell presentation="standard">
                    <Badge variant="secondary">{account.statusLabel}</Badge>
                  </TableCell>
                  <TableCell presentation="secondary">
                    {account.verified ? "موثّق" : "—"}
                  </TableCell>
                  <TableCell presentation="secondary">
                    {usage(account, "rooms")}
                  </TableCell>
                  <TableCell presentation="secondary">
                    {usage(account, "packages")}
                  </TableCell>
                  <TableCell presentation="secondary">
                    {account.plan.validUntil}
                  </TableCell>
                  <TableCell presentation="center">
                    <BtnV2
                      type="button"
                      variant="none"
                      title="عرض التفاصيل"
                      aria-label={`عرض تفاصيل ${account.name}`}
                      onClick={(event) => {
                        event.stopPropagation();
                        navigate(String(account.id));
                      }}
                      className="inline-flex size-9 items-center justify-center rounded-md text-users-text-muted transition-colors hover:bg-users-stat-neutral-bg hover:text-users-text-primary"
                    >
                      <Eye size={18} />
                    </BtnV2>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={headings.length} presentation="empty">
                  لا يوجد حاليًا
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};
