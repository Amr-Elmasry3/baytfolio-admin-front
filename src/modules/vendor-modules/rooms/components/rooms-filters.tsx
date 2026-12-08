import { useState } from "react";

import {
  BtnV2,
  FiltersBox,
  SearchInputGroup,
} from "@/shared/components/common";
import { Badge } from "@/shared/components/ui";

import { ArrowUpDown, RotateCcw } from "lucide-react";

import { FilterSelect } from "../atoms/filter-select";
import { roomFilterOptions } from "../constants/rooms.constants";

export const RoomsFilters = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [subcategory, setSubcategory] = useState("all");
  const [availability, setAvailability] = useState("all");
  const [status, setStatus] = useState("all");
  const [sort, setSort] = useState("recently-updated");

  return (
    <div className="space-y-3">
      <FiltersBox className="grid grid-cols-1 items-center gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <SearchInputGroup
          className="min-w-0 w-full sm:col-span-2 xl:col-span-1"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="ابحث باسم الغرفة أو الكود..."
        />
        <FilterSelect
          label="التصنيف:"
          value={category}
          options={roomFilterOptions.category}
          onChange={setCategory}
        />
        <FilterSelect
          label="التصنيف الفرعي:"
          value={subcategory}
          options={roomFilterOptions.subcategory}
          onChange={setSubcategory}
        />
        <FilterSelect
          label="التوفر:"
          value={availability}
          options={roomFilterOptions.availability}
          onChange={setAvailability}
        />
        <FilterSelect
          label="الحالة:"
          value={status}
          options={roomFilterOptions.status}
          onChange={setStatus}
        />
      </FiltersBox>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="w-full max-w-56">
          <FilterSelect
            value={sort}
            options={roomFilterOptions.sort}
            onChange={setSort}
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Badge className="bg-white px-3 py-1.5 text-xs text-text-secondary">
            <ArrowUpDown className="size-3.5" />
            إجمالي النتائج: 23 غرفة
          </Badge>
          <BtnV2 type="button" variant="link" className="gap-1.5">
            <RotateCcw className="size-4" />
            مسح الفلاتر
          </BtnV2>
        </div>
      </div>
    </div>
  );
};
