import { useQuery } from "@tanstack/react-query";

import { fetchCmsOverview, isCmsApiConfigured } from "../api/cms.api";
import { cmsOverviewMock } from "../api/cms.mock";

export const useCmsOverview = () => {
  const query = useQuery({
    queryKey: ["admin-cms-overview"],
    queryFn: fetchCmsOverview,
    enabled: isCmsApiConfigured,
  });
  return isCmsApiConfigured ? (query.data ?? cmsOverviewMock) : cmsOverviewMock;
};
