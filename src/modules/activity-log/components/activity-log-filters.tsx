import { CalendarDays, RotateCcw } from "lucide-react";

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

import {
  ALL_FILTER_VALUE,
  activityLogCopy,
} from "../constants/activity-log.constants";

import type { FilterOption } from "../utils/activity-log-view";

interface ActivityLogFiltersProps {
  search: string;
  module: string;
  action: string;
  admin: string;
  moduleOptions: FilterOption[];
  actionOptions: FilterOption[];
  adminOptions: FilterOption[];
  onSearchChange: (value: string) => void;
  onModuleChange: (value: string) => void;
  onActionChange: (value: string) => void;
  onAdminChange: (value: string) => void;
  onResetFilters: () => void;
}

export const ActivityLogFilters = ({
  search,
  module,
  action,
  admin,
  moduleOptions,
  actionOptions,
  adminOptions,
  onSearchChange,
  onModuleChange,
  onActionChange,
  onAdminChange,
  onResetFilters,
}: ActivityLogFiltersProps) => {
  return (
    <FiltersBox className="flex flex-col gap-3 lg:flex-row lg:items-center">
      <SearchInputGroup
        className="min-w-0 flex-1"
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder={activityLogCopy.searchPlaceholder}
      />

      <div className="flex flex-wrap items-center gap-3">
        <Select value={module} onValueChange={onModuleChange}>
          <SelectTrigger>
            <SelectValue placeholder={activityLogCopy.allModules} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL_FILTER_VALUE}>
              {activityLogCopy.allModules}
            </SelectItem>
            {moduleOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={action} onValueChange={onActionChange}>
          <SelectTrigger>
            <SelectValue placeholder={activityLogCopy.allActions} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL_FILTER_VALUE}>
              {activityLogCopy.allActions}
            </SelectItem>
            {actionOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={admin} onValueChange={onAdminChange}>
          <SelectTrigger>
            <SelectValue placeholder={activityLogCopy.allAdmins} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL_FILTER_VALUE}>
              {activityLogCopy.allAdmins}
            </SelectItem>
            {adminOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <span className="flex h-11 items-center gap-2 rounded-md border border-border bg-background px-3.5 text-sm font-medium text-primary">
          <CalendarDays className="size-4 text-text-secondary" />
          {activityLogCopy.todayChip}
        </span>

        <BtnV2
          type="button"
          variant="outline"
          size="icon"
          onClick={onResetFilters}
          aria-label={activityLogCopy.resetFilters}
          title={activityLogCopy.resetFilters}
          className="rounded-full"
        >
          <RotateCcw className="size-4" />
        </BtnV2>
      </div>
    </FiltersBox>
  );
};
