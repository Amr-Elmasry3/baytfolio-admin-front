import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { useQueryStates } from "nuqs";
import { useParams } from "react-router";
import { fetchCommercialAccountById } from "../api/business-account-details.api";
import {
  fetchCommercialAccounts,
  type CommercialAccount,
} from "../api/business-accounts.api";
import {
  adminUsageLimits,
  businessAccount,
  vendorUsageLimits,
} from "../data/business-accounts.data";
import { businessAccountsParams } from "../utils/business-accounts-params";
import { toUsageLimitView } from "../utils/business-accounts-view";

export const isApiConfigured =
  Boolean(import.meta.env.VITE_API_URL) && import.meta.env.MODE !== "test";

const mockAccount: CommercialAccount = {
  ...businessAccount,
  maxRooms: 50,
  maxPackages: 10,
  adminLimits: adminUsageLimits,
  vendorLimits: vendorUsageLimits,
};

export const useBusinessAccounts = () => {
  const [{ search, contractStatus, limitStatus, page }, setParams] =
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
  return {
    search,
    contractStatus,
    limitStatus,
    page,
    setParams,
    items: isApiConfigured ? (query.data?.items ?? []) : [mockAccount],
    total: isApiConfigured ? (query.data?.total ?? 0) : 1,
    contractStatuses: query.data?.contractStatuses ?? [],
    isLoading: isApiConfigured && query.isLoading,
    isError: isApiConfigured && query.isError,
    isApiConfigured,
  };
};

export const useBusinessAccountDetails = () => {
  const { accountId = "" } = useParams();
  const query = useQuery({
    queryKey: ["admin-commercial-account", accountId],
    queryFn: () => fetchCommercialAccountById(accountId),
    enabled: isApiConfigured && Boolean(accountId),
  });
  const account = isApiConfigured ? (query.data ?? null) : mockAccount;
  const adminLimits = useMemo(
    () => (account?.adminLimits ?? []).map(toUsageLimitView),
    [account],
  );
  const vendorLimits = useMemo(
    () => (account?.vendorLimits ?? []).map(toUsageLimitView),
    [account],
  );
  return {
    account,
    adminLimits,
    vendorLimits,
    isLoading: isApiConfigured && query.isLoading,
    isError: isApiConfigured && query.isError,
    isApiConfigured,
  };
};
