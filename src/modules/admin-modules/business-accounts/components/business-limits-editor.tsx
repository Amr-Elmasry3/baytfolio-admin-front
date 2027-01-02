import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Loader2, Save } from "lucide-react";
import { toast } from "sonner";
import { parseApiError } from "@/shared/api/api-error";
import { BtnV2 } from "@/shared/components/common";
import { Input } from "@/shared/components/ui";
import { cn } from "@/shared/utils/cn";
import {
  updateCommercialAccountLimits,
  type CommercialAccount,
} from "../api/business-accounts.api";

export const BusinessLimitsEditor = ({
  account,
}: {
  account: CommercialAccount;
}) => {
  const queryClient = useQueryClient();
  const [maxRooms, setMaxRooms] = useState(String(account.maxRooms));
  const [maxPackages, setMaxPackages] = useState(String(account.maxPackages));
  const [saving, setSaving] = useState(false);
  const isDirty =
    Number(maxRooms) !== account.maxRooms ||
    Number(maxPackages) !== account.maxPackages;
  const isValid =
    Number.isInteger(Number(maxRooms)) &&
    Number(maxRooms) >= 0 &&
    Number.isInteger(Number(maxPackages)) &&
    Number(maxPackages) >= 0 &&
    maxRooms !== "" &&
    maxPackages !== "";

  const onSave = async () => {
    setSaving(true);
    try {
      await updateCommercialAccountLimits(Number(account.id), {
        maxRooms: Number(maxRooms),
        maxPackages: Number(maxPackages),
      });
      await queryClient.invalidateQueries({
        queryKey: ["admin-commercial-account", String(account.id)],
      });
      await queryClient.invalidateQueries({
        queryKey: ["admin-commercial-accounts"],
      });
      toast.success("تم حفظ حدود الحساب بنجاح");
    } catch (error) {
      toast.error(parseApiError(error).message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="rounded-2xl bg-card p-5 shadow-sm sm:p-6">
      <h2 className="text-[15px] font-bold text-text-primary">
        تعديل حدود الحساب
      </h2>
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="space-y-2 text-xs font-medium text-text-secondary">
          حد الغرف
          <Input
            type="number"
            min={0}
            value={maxRooms}
            onChange={(event) => setMaxRooms(event.target.value)}
          />
        </label>
        <label className="space-y-2 text-xs font-medium text-text-secondary">
          حد الباقات
          <Input
            type="number"
            min={0}
            value={maxPackages}
            onChange={(event) => setMaxPackages(event.target.value)}
          />
        </label>
      </div>
      <BtnV2
        type="button"
        disabled={!isDirty || !isValid || saving}
        onClick={onSave}
        className={cn("mt-4", !isDirty && "opacity-50")}
      >
        {saving ? (
          <Loader2 className="size-4 animate-spin" />
        ) : (
          <Save className="size-4" />
        )}
        {saving ? "جاري حفظ التعديلات..." : "حفظ التعديلات"}
      </BtnV2>
    </section>
  );
};
