import { Badge } from "@/shared/components/ui";
import {
  BtnV2,
  FiltersBox,
  SearchInputGroup,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/common";
import { RotateCcw } from "lucide-react";
import { useBusinessAccounts } from "../hooks/use-business-accounts";

export const BusinessAccountsFilters = () => {
  const {
    search,
    contractStatus,
    limitStatus,
    accountId,
    items,
    selected,
    total,
    contractStatuses,
    setParams,
  } = useBusinessAccounts();
  return (
    <section className="business-accounts-filters">
      <FiltersBox className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <SearchInputGroup
          className="min-w-0 flex-1"
          value={search}
          onChange={(event) =>
            setParams({ search: event.target.value, page: 1, accountId: "" })
          }
          placeholder="ابحث باسم الحساب التجاري..."
        />
        <div className="flex flex-col min-[540px]:flex-row flex-wrap min-[540px]:items-center gap-3">
          <Select
            value={accountId || (selected ? String(selected.id) : "")}
            onValueChange={(value) => setParams({ accountId: value })}
          >
            <SelectTrigger selectLabel="الحساب:">
              <SelectValue placeholder="اختر الحساب" />
            </SelectTrigger>
            <SelectContent>
              {items.map((item) => (
                <SelectItem key={item.id} value={String(item.id)}>
                  {item.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select
            value={contractStatus}
            onValueChange={(value) =>
              setParams({ contractStatus: value, page: 1, accountId: "" })
            }
          >
            <SelectTrigger selectLabel="حالة العقد:">
              <SelectValue placeholder="كل الحالات" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">كل الحالات</SelectItem>
              {contractStatuses.map((status) => (
                <SelectItem key={status.value} value={String(status.value)}>
                  {status.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select
            value={limitStatus}
            onValueChange={(value) =>
              setParams({ limitStatus: value, page: 1, accountId: "" })
            }
          >
            <SelectTrigger selectLabel="حالة الحدود:">
              <SelectValue placeholder="كل الحدود" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">كل الحدود</SelectItem>
              <SelectItem value="near_limit">قريب من الحد</SelectItem>
              <SelectItem value="exceeded">تجاوز الحد</SelectItem>
            </SelectContent>
          </Select>
          <BtnV2
            type="button"
            variant="outline"
            size="lg"
            onClick={() =>
              setParams({
                search: "",
                contractStatus: "",
                limitStatus: "",
                page: 1,
                accountId: "",
              })
            }
            className="rounded-md"
          >
            <RotateCcw className="size-3.5" />
            إعادة ضبط
          </BtnV2>
          <Badge variant="secondary" className="px-3 py-1.5">
            النتائج: {total}
          </Badge>
        </div>
      </FiltersBox>
    </section>
  );
};
