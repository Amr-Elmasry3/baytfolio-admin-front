import { Badge } from "@/shared/components/ui";
import {
  FiltersBox,
  SearchInputGroup,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/common";

import { useQueryStates } from "nuqs";
import { promotionsParams } from "../utils/promotions-params";

import {
  promotionStatusOptions,
  promotionTypeOptions,
} from "../constants/promotions.constants";
import { usePromotions } from "../hooks/use-promotions";

export const PromotionsFilters = () => {
  const [{ tab, search, type, status }, setParams] =
    useQueryStates(promotionsParams);
  const { activeCount, pendingCount } = usePromotions();

  const isCurrent = tab === "current";

  return (
    <FiltersBox className="flex flex-col gap-3 sm:flex-row lg:items-center">
      <SearchInputGroup
        className="min-w-0 flex-1"
        value={search}
        onChange={(event) => setParams({ search: event.target.value, page: 1 })}
        placeholder="ابحث باسم الغرفة أو الباقة أو المعرض..."
      />

      <div className="flex flex-col gap-3 min-[540px]:flex-row min-[540px]:flex-wrap min-[540px]:items-center">
        <Select
          value={type}
          onValueChange={(value) => setParams({ type: value, page: 1 })}
        >
          <SelectTrigger selectLabel="النوع:">
            <SelectValue placeholder="الكل" />
          </SelectTrigger>

          <SelectContent>
            {promotionTypeOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={status}
          onValueChange={(value) => setParams({ status: value, page: 1 })}
        >
          <SelectTrigger selectLabel="الحالة:">
            <SelectValue placeholder="كل الحالات" />
          </SelectTrigger>

          <SelectContent>
            {promotionStatusOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Badge
          variant="outline"
          className="gap-1.5 border-border bg-white px-3 py-2 text-[11px] font-medium text-text-secondary"
        >
          <span
            className={`size-1.5 rounded-full ${isCurrent ? "bg-status-active-fg" : "bg-users-status-pending-fg"}`}
          />

          {isCurrent
            ? `إجمالي الترويجات الجارية: ${activeCount ?? "—"} نشطة`
            : `إجمالي الطلبات الواردة: ${pendingCount ?? "—"} طلبات معلقة`}
        </Badge>
      </div>
    </FiltersBox>
  );
};
