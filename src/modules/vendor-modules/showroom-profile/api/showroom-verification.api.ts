import { httpClient } from "@/shared/api/http-client";
import {
  dash,
  formatDate,
  list,
  num,
  pick,
  rec,
  text,
  type Rec,
} from "../utils/api-helpers";
import type {
  ShowroomVerification,
  VerificationStatus,
} from "../types/showroom-profile.types";

const verificationStatus = (item: Rec): VerificationStatus => {
  const status = rec(item.status);
  const value = num(status.value) ?? num(item.statusValue);
  const name = (text(status.name) || text(item.status)).toUpperCase();
  if (value === 1 || ["APPROVED", "VERIFIED", "ACTIVE"].includes(name))
    return "verified";
  if (
    value === 0 ||
    value === 2 ||
    ["PENDING", "UNDER_REVIEW", "UNDER-REVIEW"].includes(name)
  )
    return "under-review";
  return "unverified";
};

export const fetchShowroomVerification =
  async (): Promise<ShowroomVerification> => {
    const { data } = await httpClient.get("/v1/vendor/showroom/verification");
    const item = rec(rec(data).data);
    const verification = Object.keys(rec(item.verification)).length
      ? rec(item.verification)
      : item;
    const status = rec(verification.status);
    const historyRaw = list(
      pick(verification, ["history", "records", "previousPeriods"]),
    );
    return {
      status: verificationStatus(verification),
      statusLabel: dash(text(status.label) || text(verification.statusLabel)),
      monthlyPrice: num(
        pick(verification, ["monthlyPrice", "pricePerMonth", "monthPrice"]) ??
          pick(item, ["monthlyPrice", "pricePerMonth"]),
      ),
      submittedDate: formatDate(
        pick(verification, ["submittedAt", "requestedAt", "createdAt"]),
      ),
      securityId: dash(
        text(pick(verification, ["securityId", "reference", "code"])),
      ),
      startDate: formatDate(pick(verification, ["startAt", "startsAt"])),
      endDate: formatDate(pick(verification, ["endAt", "endsAt"])),
      paidAmount: num(
        pick(verification, ["paidAmount", "amount", "totalAmount", "price"]),
      ),
      history: historyRaw.map((raw, index) => {
        const record = rec(raw);
        const recordStatus = rec(record.status);
        return {
          id: String(record.id ?? index),
          period: `${formatDate(pick(record, ["startAt", "startsAt"]))} — ${formatDate(pick(record, ["endAt", "endsAt"]))}`,
          amount: num(pick(record, ["paidAmount", "amount", "price"])),
          statusLabel: dash(
            text(recordStatus.label) || text(record.statusLabel),
          ),
        };
      }),
    };
  };

export const applyVerification = async (month: number) => {
  await httpClient.post("/v1/vendor/showroom/verification", { month });
};
