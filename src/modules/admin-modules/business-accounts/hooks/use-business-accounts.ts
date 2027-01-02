import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { useQueryStates } from "nuqs";
import { fetchCommercialAccounts } from "../api/business-accounts.api";
import {
  adminUsageLimits,
  businessAccount,
  vendorUsageLimits,
} from "../data/business-accounts.data";
import { businessAccountsParams } from "../utils/business-accounts-params";
import { toUsageLimitView } from "../utils/business-accounts-view";

export const isApiConfigured =
  Boolean(import.meta.env.VITE_API_URL) && import.meta.env.MODE !== "test";

export const useBusinessAccounts = () => {
  const [{ search, contractStatus, limitStatus, page, accountId }, setParams] =
    useQueryStates(businessAccountsParams);
  const query = useQuery({
    queryKey: [
      "admin-commercial-accounts",
      search,
      contractStatus,
      limitStatus,
      page,
    ],
    queryFn: () =>
      fetchCommercialAccounts({ search, contractStatus, limitStatus, page }),
    enabled: isApiConfigured,
  });
  const items = query.data?.items ?? [];
  const selected =
    items.find((item) => String(item.id) === accountId) ?? items[0] ?? null;
  const account = isApiConfigured ? selected : businessAccount;
  const adminLimits = useMemo(
    () =>
      (isApiConfigured ? (selected?.adminLimits ?? []) : adminUsageLimits).map(
        toUsageLimitView,
      ),
    [selected],
  );
  const vendorLimits = useMemo(
    () =>
      (isApiConfigured
        ? (selected?.vendorLimits ?? [])
        : vendorUsageLimits
      ).map(toUsageLimitView),
    [selected],
  );
  return {
    search,
    contractStatus,
    limitStatus,
    page,
    accountId,
    setParams,
    items,
    account,
    selected,
    adminLimits,
    vendorLimits,
    total: isApiConfigured ? (query.data?.total ?? 0) : 1,
    contractStatuses: query.data?.contractStatuses ?? [],
    isLoading: isApiConfigured && query.isLoading,
    isError: isApiConfigured && query.isError,
    isApiConfigured,
    refetch: query.refetch,
  };
};
