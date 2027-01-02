import { httpClient } from "@/shared/api/http-client";
import {
  dash,
  formatDate,
  num,
  pick,
  rec,
  text,
  type Rec,
} from "../utils/api-helpers";
import type {
  ContractUsageItem,
  ShowroomContract,
} from "../types/showroom-profile.types";

const usageItem = (
  key: string,
  label: string,
  caption: string,
  unit: string,
  source: Rec,
): ContractUsageItem => ({
  key,
  label,
  caption,
  unit,
  used: num(pick(source, ["used", "current", "count"])),
  total: num(pick(source, ["max", "total", "limit"])),
});

export const fetchShowroomContract = async (): Promise<ShowroomContract> => {
  const { data } = await httpClient.get("/v1/vendor/showroom/contract");
  const item = rec(rec(data).data);
  const contract = Object.keys(rec(item.contract)).length
    ? rec(item.contract)
    : item;
  const status = rec(contract.status);
  const quota = rec(pick(contract, ["quota", "usage", "content", "limits"]));
  const endRaw = pick(contract, ["endAt", "endsAt", "endDate"]);
  const end = endRaw ? new Date(String(endRaw).replace(" ", "T")) : null;
  const remainingDays =
    end && !Number.isNaN(end.getTime())
      ? Math.max(0, Math.ceil((end.getTime() - Date.now()) / 86400000))
      : num(contract.remainingDays);
  const rooms = Object.keys(rec(quota.rooms)).length
    ? rec(quota.rooms)
    : rec(contract.roomsQuota);
  const packages = Object.keys(rec(quota.packages)).length
    ? rec(quota.packages)
    : rec(contract.packagesQuota);
  return {
    number: dash(text(pick(contract, ["contractNumber", "number", "code"]))),
    statusLabel: dash(text(status.label) || text(contract.statusLabel)),
    stateLabel: dash(text(status.label) || text(contract.statusLabel)),
    startDate: formatDate(
      pick(contract, ["startedAt", "startsAt", "startDate"]),
    ),
    endDate: formatDate(endRaw),
    remainingDays,
    value: num(pick(contract, ["amount", "value", "price", "totalAmount"])),
    usage: [
      usageItem("rooms", "الغرف", "المساحات المعروضة", "غرفة", rooms),
      usageItem(
        "packages",
        "باقات التجهيز",
        "الحزم المتكاملة",
        "باقة",
        packages,
      ),
    ],
  };
};
