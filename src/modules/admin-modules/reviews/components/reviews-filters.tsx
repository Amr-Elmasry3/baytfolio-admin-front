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

import { RotateCcw, Star } from "lucide-react";

import { useReviews } from "../hooks/use-reviews";

export const ReviewsFilters = () => {
  const { search, status, rating, total, setParams } = useReviews();

  return (
    <section className="reviews-filters">
      <FiltersBox className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <SearchInputGroup
          className="min-w-0 flex-1"
          value={search}
          onChange={(event) =>
            setParams({ search: event.target.value, page: 1 })
          }
          placeholder="ابحث باسم المستخدم أو التعليق..."
        />

        <div className="flex flex-col min-[540px]:flex-row flex-wrap min-[540px]:items-center gap-3">
          <Select
            value={status}
            onValueChange={(value) => setParams({ status: value, page: 1 })}
          >
            <SelectTrigger selectLabel="الحالة:">
              <SelectValue placeholder="كل الحالات" />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="all">كل الحالات</SelectItem>
              <SelectItem value="pending">بانتظار المراجعة</SelectItem>
              <SelectItem value="published">منشور</SelectItem>
              <SelectItem value="rejected">مرفوض</SelectItem>
              <SelectItem value="hidden">مخفي</SelectItem>
            </SelectContent>
          </Select>

          <Select
            value={rating}
            onValueChange={(value) => setParams({ rating: value, page: 1 })}
          >
            <SelectTrigger
              selectLabel="التقييم:"
              selectIcon={<Star className="fill-accent text-accent size-4" />}
            >
              <SelectValue placeholder="كل التقييمات" />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="all">كل التقييمات</SelectItem>
              {[5, 4, 3, 2, 1].map((value) => (
                <SelectItem key={value} value={String(value)}>
                  {value} نجوم
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <BtnV2
            type="button"
            variant="outline"
            size="lg"
            onClick={() =>
              setParams({ search: "", status: "", rating: "", page: 1 })
            }
            className="rounded-md"
          >
            <RotateCcw className="size-3.5" />
            إعادة ضبط
          </BtnV2>

          <div className="max-[540px]:flex max-[540px]:justify-center">
            <Badge variant="secondary" className="px-3 py-1.5">
              النتائج: {total}
            </Badge>
          </div>
        </div>
      </FiltersBox>
    </section>
  );
};
