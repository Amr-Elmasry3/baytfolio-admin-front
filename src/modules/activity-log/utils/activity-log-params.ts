import { parseAsInteger, parseAsString } from "nuqs";

import { ALL_FILTER_VALUE } from "../constants/activity-log.constants";

const urlOptions = { clearOnDefault: false };

export const activityLogParams = {
  page: parseAsInteger.withDefault(1).withOptions(urlOptions),
  search: parseAsString.withDefault(""),
  module: parseAsString.withDefault(ALL_FILTER_VALUE),
  action: parseAsString.withDefault(ALL_FILTER_VALUE),
  admin: parseAsString.withDefault(ALL_FILTER_VALUE),
};

export function clampActivityLogPage(page: number, totalPages: number): number {
  if (totalPages <= 0 || page < 1) {
    return 1;
  }

  return Math.min(page, totalPages);
}
