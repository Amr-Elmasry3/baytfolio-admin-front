import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

import { fetchShowroomDetails } from "../api/showrooms.api";
import { getShowroomDetails } from "../api/showroom-details.mock";
import type { ShowroomDetailsTab } from "../components/details/showroom-details-tabs";

const isApiConfigured =
  Boolean(import.meta.env.VITE_API_URL) && import.meta.env.MODE !== "test";

export function useShowroomDetails(showroomId?: string) {
  const [activeTab, setActiveTab] = useState<ShowroomDetailsTab>("overview");
  const query = useQuery({
    queryKey: ["admin-showroom-details", showroomId],
    queryFn: () => fetchShowroomDetails(showroomId!),
    enabled: isApiConfigured && Boolean(showroomId),
  });
  const showroom = isApiConfigured
    ? query.data
    : showroomId
      ? getShowroomDetails(showroomId)
      : undefined;
  return {
    showroom,
    activeTab,
    setActiveTab,
    isLoading: isApiConfigured && query.isLoading,
    isError: isApiConfigured && query.isError,
  };
}
